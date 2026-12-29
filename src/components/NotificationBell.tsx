import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Bell, CheckCheck, MessageSquareHeart, Users, X } from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { fetchUserNotifications, type UserNotificationItem } from '../lib/firebase';
import type { WorkspaceTab } from '../types/study';

interface NotificationBellProps {
  darkHeader?: boolean;
  onNavigate: (tab: WorkspaceTab) => void;
}

function readKeysStorage(uid: string): string[] {
  try {
    const raw = localStorage.getItem(`openrevise_read_notifs_v1_${uid}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function writeKeysStorage(uid: string, keys: string[]) {
  try {
    localStorage.setItem(`openrevise_read_notifs_v1_${uid}`, JSON.stringify(keys.slice(-200)));
  } catch {
    // ignore
  }
}

export function NotificationBell({
  darkHeader = false,
  onNavigate,
}: NotificationBellProps) {
  const { user } = useStudy();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<UserNotificationItem[]>([]);
  const [readKeys, setReadKeys] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const loadNotifications = useCallback(async (uid: string) => {
    setLoading(true);
    const list = await fetchUserNotifications(uid);
    setItems(list);
    setReadKeys(readKeysStorage(uid));
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!user || !user.emailVerified) {
      setItems([]);
      setReadKeys([]);
      return;
    }
    void loadNotifications(user.uid);
  }, [user, loadNotifications]);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [open]);

  const unreadCount = useMemo(() => {
    const set = new Set(readKeys);
    return items.filter((item) => !set.has(item.key)).length;
  }, [items, readKeys]);

  if (!user || !user.emailVerified) return null;

  const markRead = (key: string) => {
    if (readKeys.includes(key)) return;
    const next = [...readKeys, key];
    setReadKeys(next);
    writeKeysStorage(user.uid, next);
  };

  const markAllRead = () => {
    const next = Array.from(new Set([...readKeys, ...items.map((i) => i.key)]));
    setReadKeys(next);
    writeKeysStorage(user.uid, next);
  };

  const triggerClass = darkHeader
    ? 'relative p-2 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-colors'
    : 'relative p-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-ink-2 hover:text-ink cursor-pointer transition-colors';

  const readSet = new Set(readKeys);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => {
          const nextOpen = !open;
          setOpen(nextOpen);
          if (nextOpen) {
            void loadNotifications(user.uid);
          }
        }}
        aria-label={unreadCount > 0 ? `Notifications (${unreadCount} unread)` : 'Notifications'}
        title="Notifications"
        className={triggerClass}
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-amber-400 text-[#0b221e] text-[10px] font-extrabold leading-4 text-center tabular-nums">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 z-50 w-80 max-w-[90vw] sticker-card or-glass-strong overflow-hidden text-ink">
          <div className="flex items-center justify-between px-4 py-3 border-b border-hairline bg-subtle/40">
            <p className="text-xs font-extrabold tracking-wide uppercase text-ink-muted">
              Notifications
            </p>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllRead}
                  className="inline-flex items-center gap-1 text-[10px] font-bold text-accent hover:underline cursor-pointer"
                >
                  <CheckCheck className="w-3 h-3" />
                  Mark all read
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close notifications"
                className="text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-[color:var(--border-hairline)]">
            {loading && items.length === 0 ? (
              <p className="px-4 py-6 text-center text-xs text-ink-muted">Checking updates...</p>
            ) : items.length === 0 ? (
              <p className="px-4 py-6 text-center text-xs text-ink-muted leading-relaxed">
                No updates yet. When your community materials are approved or your feedback status
                changes, it will show up here.
              </p>
            ) : (
              items.map((item) => {
                const isUnread = !readSet.has(item.key);
                const Icon = item.kind === 'community' ? Users : MessageSquareHeart;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      markRead(item.key);
                      setOpen(false);
                      onNavigate(item.targetTab);
                    }}
                    className={`w-full px-4 py-3 text-left flex items-start gap-2.5 hover-bg-subtle transition-colors cursor-pointer ${
                      isUnread ? 'bg-accent-soft/45' : ''
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        isUnread ? 'text-accent' : 'text-ink-muted'
                      }`}
                    />
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p className="text-xs font-bold text-ink truncate">{item.title}</p>
                      <p className="text-[11px] text-ink-2 leading-snug line-clamp-2">
                        {item.subtitle}
                      </p>
                      <p className="text-[10px] text-ink-muted">
                        {new Date(item.updatedAtMs).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'short',
                        })}
                      </p>
                    </div>
                    {isUnread && (
                      <span className="w-2 h-2 rounded-full bg-accent mt-1.5 shrink-0" />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
