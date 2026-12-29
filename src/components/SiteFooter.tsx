import { OpenReviseLogo } from './OpenReviseLogo';
import { PWAInstallButton } from './PWAInstallButton';
import type { WorkspaceTab } from '../types/study';

interface SiteFooterProps {
  onNavigate: (tab: WorkspaceTab) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const linkBtn = (tab: WorkspaceTab, label: string) => (
    <button
      key={tab}
      type="button"
      onClick={() => onNavigate(tab)}
      className="text-xs font-medium text-ink-2 hover:text-accent hover:underline underline-offset-4 transition-colors cursor-pointer"
    >
      {label}
    </button>
  );

  return (
    <footer className="border-t border-hairline bg-surface/80 mt-auto">
      <div className="max-w-[1040px] mx-auto px-4 md:px-6 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="space-y-2 max-w-xs">
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="inline-flex items-center gap-2 cursor-pointer"
            >
              <OpenReviseLogo size={26} />
              <span className="font-display text-base font-extrabold tracking-tight text-ink">
                OpenRevise
              </span>
            </button>
            <p className="text-xs text-ink-muted leading-relaxed">
              Free revision notes, spaced-repetition flashcards, quizzes, and past paper tracking
              for Cambridge IGCSE/O Level and Pearson Edexcel students.
            </p>
            <div className="pt-1">
              <PWAInstallButton variant="subtle" />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-left">
            <div className="space-y-2">
              <p className="text-[11px] font-extrabold tracking-wider uppercase text-ink-muted">
                Study
              </p>
              <div className="flex flex-col items-start gap-1.5">
                {linkBtn('revision', 'Revision Notes')}
                {linkBtn('flashcards', 'Flashcards')}
                {linkBtn('quizzes', 'Quizzes')}
                {linkBtn('pastpapers', 'Past Papers')}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-extrabold tracking-wider uppercase text-ink-muted">
                Community
              </p>
              <div className="flex flex-col items-start gap-1.5">
                {linkBtn('community', 'Shared Materials')}
                {linkBtn('leaderboard', 'Leaderboard')}
                {linkBtn('feedback', 'Send Feedback')}
                {linkBtn('settings', 'Settings & Data')}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-extrabold tracking-wider uppercase text-ink-muted">
                About &amp; Legal
              </p>
              <div className="flex flex-col items-start gap-1.5">
                {linkBtn('about', 'About')}
                {linkBtn('privacy', 'Privacy Policy')}
                {linkBtn('terms', 'Terms of Use')}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-ink-muted">
          <p>© {new Date().getFullYear()} OpenRevise. For students. Made by students.</p>
          <p>Not affiliated with Cambridge Assessment International Education or Pearson Edexcel.</p>
        </div>
      </div>
    </footer>
  );
}
