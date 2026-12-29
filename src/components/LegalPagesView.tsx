import { ArrowLeft, BookOpen, Shield, Scale, Sparkles } from 'lucide-react';
import type { WorkspaceTab } from '../types/study';

interface LegalPagesViewProps {
  page: 'about' | 'privacy' | 'terms';
  onNavigate: (tab: WorkspaceTab) => void;
}

export function LegalPagesView({ page, onNavigate }: LegalPagesViewProps) {
  const navBtn = (id: 'about' | 'privacy' | 'terms', label: string) => (
    <button
      key={id}
      type="button"
      onClick={() => onNavigate(id)}
      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
        page === id
          ? 'btn-accent'
          : 'bg-surface border-hairline text-ink-2 hover:text-ink hover-bg-subtle'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="max-w-[780px] mx-auto space-y-6 pt-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-2 hover:text-ink transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </button>

        <div className="flex items-center gap-2">
          {navBtn('about', 'About')}
          {navBtn('privacy', 'Privacy Policy')}
          {navBtn('terms', 'Terms of Use')}
        </div>
      </div>

      {page === 'about' && (
        <article className="relative pt-2.5">
          <span className="sticker-tag-dark absolute left-5 top-0 z-10 inline-flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            About OpenRevise
          </span>
          <div className="sticker-card p-6 sm:p-8 pt-9 space-y-5 text-sm text-ink-2 leading-relaxed">
            <header className="space-y-2">
              <h1 className="font-serif-display text-3xl font-bold text-[color:var(--ink-strong)]">
                Free, focused revision for every IGCSE &amp; O Level student
              </h1>
              <p className="text-sm text-ink-2">
                OpenRevise was built to make high-quality revision notes, flashcards, practice
                quizzes, and past-paper tracking freely accessible without paywalls or cluttered ads.
              </p>
            </header>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-ink">What you get</h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  Structured notes, key definitions, and examiner tips across 20 Cambridge CAIE
                  and Pearson Edexcel IGCSE/O Level subjects.
                </li>
                <li>
                  Spaced-repetition flashcards (SM-2 scheduling) so you review tricky cards right
                  before you forget them.
                </li>
                <li>
                  Topic quizzes, timed mock exams, Daily 5 challenges, and an automatic Mistake
                  Notebook &amp; Weakness Detector.
                </li>
                <li>
                  Past paper links, completion tracking, and customizable grade-boundary
                  calculators.
                </li>
                <li>
                  A moderated Community Materials library where students share helpful revision
                  sheets and study links.
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-ink">Always improving</h2>
              <p>
                OpenRevise is actively maintained by a student developer. If you spot a syllabus
                error, want a new subject covered, or have an idea for a tool, send a message from
                the Feedback page.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('feedback')}
                className="sticker-nav-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold cursor-pointer mt-1"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Send feedback
              </button>
            </section>

            <p className="text-xs text-ink-muted pt-3 border-t border-hairline">
              OpenRevise is an independent revision platform and is not affiliated with, endorsed
              by, or sponsored by Cambridge Assessment International Education (CAIE) or Pearson
              Edexcel.
            </p>
          </div>
        </article>
      )}

      {page === 'privacy' && (
        <article className="relative pt-2.5">
          <span className="sticker-tag-dark absolute left-5 top-0 z-10 inline-flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5" />
            Privacy Policy
          </span>
          <div className="sticker-card p-6 sm:p-8 pt-9 space-y-5 text-sm text-ink-2 leading-relaxed">
            <header className="space-y-1.5">
              <h1 className="font-serif-display text-3xl font-bold text-[color:var(--ink-strong)]">
                Privacy Policy
              </h1>
              <p className="text-xs text-ink-muted">Last updated: December 2026</p>
            </header>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-ink">1. Information we collect</h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong className="text-ink">Account details:</strong> When you create an account
                  or sign in with Google, we store your display name, account ID, and verified email
                  address through Firebase Authentication.
                </li>
                <li>
                  <strong className="text-ink">Study progress &amp; preferences:</strong> Selected
                  subjects, exam boards, year level, notes read, flashcard review schedules, quiz
                  scores, mistake notebook entries, planner tasks/exams, and past paper attempts.
                  Guests keep this data solely in their browser&apos;s local storage.
                </li>
                <li>
                  <strong className="text-ink">Community submissions:</strong> Any study sheets,
                  links, or uploaded files you choose to submit for moderation are stored with your
                  chosen display name.
                </li>
                <li>
                  <strong className="text-ink">Feedback messages:</strong> When you submit
                  feedback while signed in, we record your message, category, page context, display
                  name, and verified email address so the site maintainer can read and reply to you.
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-ink">2. How we use your data</h2>
              <p>
                We use your information only to run OpenRevise: syncing your study progress across
                devices, showing the public leaderboard (display name, points, streak, and topics
                revised — never your email), moderating student-submitted materials, and replying to
                your feedback. We do not sell your personal information to advertisers or third
                parties.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-ink">3. Visibility &amp; email privacy</h2>
              <p>
                Your email address is never shown publicly on the leaderboard, community posts, or
                other students&apos; views. Only your display name and study totals appear on the
                leaderboard.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-ink">4. Your controls: export &amp; delete</h2>
              <p>
                You can export a JSON copy of your study data or permanently delete your account and
                cloud study records at any time from{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('settings')}
                  className="font-bold text-accent hover:underline cursor-pointer"
                >
                  Settings &amp; Subjects
                </button>
                . Deleting your account clears your profile, leaderboard entry, preferences,
                planner items, flashcard schedules, quiz progress, mistakes, and past paper logs.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-ink">5. Third-party services</h2>
              <p>
                OpenRevise relies on Google Firebase (authentication and database), Cloudflare
                (hosting and edge APIs), and Resend (delivering feedback notifications from the
                server). We also link to external past paper archives hosted by third parties.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-ink">6. Contact</h2>
              <p>
                Have a privacy question or request? Reach out through the{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('feedback')}
                  className="font-bold text-accent hover:underline cursor-pointer"
                >
                  Feedback page
                </button>{' '}
                and we will respond directly.
              </p>
            </section>
          </div>
        </article>
      )}

      {page === 'terms' && (
        <article className="relative pt-2.5">
          <span className="sticker-tag-dark absolute left-5 top-0 z-10 inline-flex items-center gap-1.5">
            <Scale className="w-3.5 h-3.5" />
            Terms of Use
          </span>
          <div className="sticker-card p-6 sm:p-8 pt-9 space-y-5 text-sm text-ink-2 leading-relaxed">
            <header className="space-y-1.5">
              <h1 className="font-serif-display text-3xl font-bold text-[color:var(--ink-strong)]">
                Terms of Use
              </h1>
              <p className="text-xs text-ink-muted">Last updated: December 2026</p>
            </header>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-ink">1. Educational purpose</h2>
              <p>
                OpenRevise is provided free of charge for personal study and revision. Always verify
                exam dates, syllabus codes, and official specifications directly with your school or
                exam board.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-ink">2. Grade boundaries &amp; past papers</h2>
              <p>
                Grade-boundary calculators on OpenRevise use indicative default thresholds and can
                be customized by you. Actual exam board boundaries change every series. Past paper
                links point to publicly indexed third-party archives; copyright in exam papers and
                mark schemes belongs to their respective exam boards.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-ink">3. Community uploads &amp; conduct</h2>
              <p>
                When sharing revision sheets, files, or links, you confirm that you have permission
                to share the material and that it is accurate, safe, and respectful. Do not upload
                copyrighted textbooks, leaked exam papers, spam, or harmful content. Submissions may
                be reviewed, approved, or removed during moderation.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-ink">4. Accounts &amp; leaderboard fairness</h2>
              <p>
                Keep your sign-in credentials secure and use an appropriate display name. We may
                moderate or remove accounts or leaderboard entries involved in abuse, impersonation,
                or automated manipulation.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-ink">5. Availability</h2>
              <p>
                We work to keep OpenRevise fast, accurate, and available, but the service is
                provided &ldquo;as is&rdquo; without warranties. Features, notes, and policies may
                be updated as syllabuses evolve.
              </p>
            </section>
          </div>
        </article>
      )}
    </div>
  );
}
