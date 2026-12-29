import { useEffect, useState } from 'react';
import { Download, Share, WifiOff, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(standalone);

    const ios =
      /iPad|iPhone|iPod/.test(window.navigator.userAgent) &&
      !(window as unknown as { MSStream?: unknown }).MSStream;
    setIsIOS(ios);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const promptInstall = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
    return outcome === 'accepted';
  };

  return {
    canInstallNative: Boolean(deferredPrompt) && !isInstalled,
    isIOS: isIOS && !isInstalled,
    isInstalled,
    isDismissed,
    dismiss: () => setIsDismissed(true),
    promptInstall,
  };
}

export function PWAInstallButton({
  variant = 'header',
}: {
  variant?: 'header' | 'header-dark' | 'subtle';
}) {
  const { canInstallNative, isIOS, isInstalled, promptInstall } = usePWAInstall();
  const [showIosTip, setShowIosTip] = useState(false);

  if (isInstalled || (!canInstallNative && !isIOS)) return null;

  const btnClass =
    variant === 'header-dark'
      ? 'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap'
      : variant === 'subtle'
      ? 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink cursor-pointer transition-colors'
      : 'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-semibold text-ink cursor-pointer transition-colors whitespace-nowrap';

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => {
          if (canInstallNative) {
            void promptInstall();
          } else if (isIOS) {
            setShowIosTip((prev) => !prev);
          }
        }}
        className={btnClass}
        aria-label="Install OpenRevise app"
      >
        {isIOS && !canInstallNative ? (
          <Share className="w-3.5 h-3.5" />
        ) : (
          <Download className="w-3.5 h-3.5" />
        )}
        <span>Install app</span>
      </button>

      {showIosTip && (
        <div className="absolute left-0 sm:right-0 sm:left-auto top-full mt-2 z-50 w-64 sticker-card p-3.5 text-left space-y-1.5 text-ink">
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs font-bold">Install on iPhone / iPad</p>
            <button
              type="button"
              onClick={() => setShowIosTip(false)}
              aria-label="Close install instructions"
              className="text-ink-muted hover:text-ink cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-[11px] text-ink-2 leading-relaxed">
            Tap the <strong>Share</strong> icon in Safari, then choose{' '}
            <strong>Add to Home Screen</strong>.
          </p>
        </div>
      )}
    </div>
  );
}

export function OfflineIndicator() {
  const [offline, setOffline] = useState(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  useEffect(() => {
    const onOffline = () => setOffline(true);
    const onOnline = () => setOffline(false);
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);
    return () => {
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
    };
  }, []);

  if (!offline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0b221e] text-white text-xs font-semibold shadow-lg border border-white/15"
    >
      <WifiOff className="w-3.5 h-3.5 text-amber-300" />
      <span>Offline mode — cached notes and flashcards remain available.</span>
    </div>
  );
}
