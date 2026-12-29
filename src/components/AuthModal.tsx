import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  MailCheck,
  RefreshCw,
  X,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';

type ModalMode = 'signin' | 'signup' | 'reset';

export function EmailVerifyBanner({ className = '' }: { className?: string }) {
  const { user, resendVerificationEmail, refreshAuthUser } = useStudy();
  const [busy, setBusy] = useState<'resend' | 'refresh' | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  if (!user || user.emailVerified) return null;

  const handleResend = async () => {
    setBusy('resend');
    setNotice(null);
    const res = await resendVerificationEmail();
    setNotice(
      res.ok
        ? 'Verification email sent. Check your inbox and spam folder.'
        : res.error || 'Could not resend right now.'
    );
    setBusy(null);
  };

  const handleRefresh = async () => {
    setBusy('refresh');
    setNotice(null);
    const verified = await refreshAuthUser();
    if (!verified) {
      setNotice('Not verified yet — click the link in your email first.');
    }
    setBusy(null);
  };

  return (
    <div
      className={`rounded-xl border px-4 py-3 status-warn space-y-2 ${className}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-start gap-2 text-xs">
          <MailCheck className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            <strong>Verify your email</strong> to sync progress, send feedback, and share community notes.
            Click the verification link we sent to your inbox.
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={busy !== null}
            onClick={() => void handleResend()}
            className="px-2.5 py-1 rounded-lg border border-hairline bg-surface text-[11px] font-semibold text-ink hover-bg-subtle cursor-pointer disabled:opacity-50"
          >
            {busy === 'resend' ? 'Sending...' : 'Resend email'}
          </button>
          <button
            type="button"
            disabled={busy !== null}
            onClick={() => void handleRefresh()}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg btn-accent text-[11px] font-bold cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3 h-3 ${busy === 'refresh' ? 'animate-spin' : ''}`} />
            I&apos;ve verified
          </button>
        </div>
      </div>
      {notice && <p className="text-[11px] font-semibold">{notice}</p>}
    </div>
  );
}

export function AuthModal() {
  const {
    user,
    authModalOpen,
    authModalMode,
    closeAuthModal,
    signIn,
    signOut,
    signInWithEmail,
    signUpWithEmail,
    resendVerificationEmail,
    refreshAuthUser,
    requestPasswordReset,
  } = useStudy();

  const [mode, setMode] = useState<ModalMode>(authModalMode);
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  useEffect(() => {
    if (authModalOpen) {
      setMode(authModalMode);
      setError(null);
      setInfo(null);
      setPassword('');
    }
  }, [authModalOpen, authModalMode]);

  useEffect(() => {
    if (authModalOpen && user?.emailVerified) {
      closeAuthModal();
    }
  }, [authModalOpen, user, closeAuthModal]);

  useEffect(() => {
    if (!authModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAuthModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [authModalOpen, closeAuthModal]);

  if (!authModalOpen) return null;

  const isUnverifiedSignedIn = Boolean(user && !user.emailVerified);

  const handleGoogle = async () => {
    setError(null);
    setInfo(null);
    setBusy(true);
    try {
      await signIn();
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (mode === 'reset') {
      setBusy(true);
      const res = await requestPasswordReset(trimmedEmail);
      setBusy(false);
      if (res.ok) {
        setInfo('Password reset email sent. Check your inbox (and spam folder).');
      } else {
        setError(res.error || 'Could not send reset email.');
      }
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setBusy(true);
    if (mode === 'signup') {
      const cleanName = displayName.trim();
      if (!cleanName) {
        setBusy(false);
        setError('Please enter your name.');
        return;
      }
      const res = await signUpWithEmail(trimmedEmail, password, cleanName);
      setBusy(false);
      if (!res.ok) {
        setError(res.error || 'Could not create your account.');
      } else if (res.needsVerification) {
        setInfo('Account created! Check your email and click the verification link to finish setup.');
      } else {
        closeAuthModal();
      }
      return;
    }

    const res = await signInWithEmail(trimmedEmail, password);
    setBusy(false);
    if (!res.ok) {
      setError(res.error || 'Could not sign in.');
    }
  };

  const handleResend = async () => {
    setError(null);
    setInfo(null);
    setBusy(true);
    const res = await resendVerificationEmail();
    setBusy(false);
    if (res.ok) {
      setInfo('Verification email sent again. Check your inbox and spam folder.');
    } else {
      setError(res.error || 'Could not resend email.');
    }
  };

  const handleCheckVerified = async () => {
    setError(null);
    setInfo(null);
    setBusy(true);
    const verified = await refreshAuthUser();
    setBusy(false);
    if (!verified) {
      setError('Your email is not verified yet. Open the link in your inbox first.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={closeAuthModal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div
        className="relative w-full max-w-[420px] sticker-card or-glass-strong or-glass-sheen p-6 sm:p-7 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeAuthModal}
          aria-label="Close sign-in dialog"
          className="absolute right-4 top-4 p-1.5 rounded-lg text-ink-muted hover:text-ink hover-bg-subtle cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {isUnverifiedSignedIn ? (
          <div className="space-y-4 pt-1">
            <div className="space-y-1 pr-6">
              <span className="sticker-tag-light">Almost done</span>
              <h2
                id="auth-modal-title"
                className="text-2xl font-bold text-[color:var(--ink-strong)] pt-1"
              >
                Verify your email
              </h2>
              <p className="text-xs text-ink-2 leading-relaxed">
                We sent a verification link to your inbox. Click it to unlock cloud sync,
                feedback, and community uploads.
              </p>
            </div>

            {error && (
              <p className="text-xs font-semibold text-[color:var(--danger-text)] bg-[color:var(--danger-bg)] border border-[color:var(--danger-border)] rounded-lg px-3 py-2">
                {error}
              </p>
            )}
            {info && (
              <div className="flex items-start gap-2 text-xs font-semibold status-success border rounded-lg px-3 py-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{info}</span>
              </div>
            )}

            <button
              type="button"
              disabled={busy}
              onClick={() => void handleCheckVerified()}
              className="sticker-cta w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <MailCheck className="w-4 h-4" />}
              I&apos;ve verified my email
            </button>

            <div className="flex items-center justify-between text-xs pt-1">
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleResend()}
                className="font-semibold text-accent hover:underline cursor-pointer disabled:opacity-50"
              >
                Resend email
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  void signOut();
                  setError(null);
                  setInfo(null);
                }}
                className="font-semibold text-ink-muted hover:text-ink cursor-pointer"
              >
                Sign out
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="space-y-1 pr-6">
              <h2
                id="auth-modal-title"
                className="text-2xl font-bold text-[color:var(--ink-strong)]"
              >
                {mode === 'signup'
                  ? 'Create your account'
                  : mode === 'reset'
                  ? 'Reset password'
                  : 'Sign in'}
              </h2>
              <p className="text-xs text-ink-2">
                {mode === 'signup'
                  ? 'Save your streak, past papers, and progress across every device.'
                  : mode === 'reset'
                  ? 'Enter your email and we will send a password reset link.'
                  : 'Welcome back — sign in to sync your revision progress.'}
              </p>
            </div>

            {mode !== 'reset' && (
              <>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-subtle border border-hairline">
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signin');
                      setError(null);
                      setInfo(null);
                    }}
                    className={`py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      mode === 'signin' ? 'btn-accent' : 'text-ink-2 hover:text-ink'
                    }`}
                  >
                    Sign in
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signup');
                      setError(null);
                      setInfo(null);
                    }}
                    className={`py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      mode === 'signup' ? 'btn-accent' : 'text-ink-2 hover:text-ink'
                    }`}
                  >
                    Create account
                  </button>
                </div>

                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleGoogle()}
                  className="sticker-row w-full flex items-center justify-center gap-2.5 px-4 py-2.5 text-xs font-bold text-ink cursor-pointer disabled:opacity-60"
                >
                  <span className="w-5 h-5 rounded-full bg-accent-soft text-accent flex items-center justify-center text-[11px] font-extrabold">
                    G
                  </span>
                  Continue with Google
                </button>

                <div className="flex items-center gap-3 text-[11px] text-ink-muted">
                  <span className="flex-1 h-px bg-[color:var(--border-hairline)]" />
                  <span>or with email</span>
                  <span className="flex-1 h-px bg-[color:var(--border-hairline)]" />
                </div>
              </>
            )}

            <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3">
              {mode === 'signup' && (
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-ink">Display name</span>
                  <input
                    type="text"
                    required
                    maxLength={80}
                    autoComplete="name"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="e.g. Alex"
                    className="w-full rounded-lg border border-hairline bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent"
                  />
                </label>
              )}

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-ink">Email</span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-hairline bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent"
                />
              </label>

              {mode !== 'reset' && (
                <label className="block space-y-1">
                  <span className="flex items-center justify-between text-xs font-semibold text-ink">
                    <span>Password</span>
                    {mode === 'signin' && (
                      <button
                        type="button"
                        onClick={() => {
                          setMode('reset');
                          setError(null);
                          setInfo(null);
                        }}
                        className="text-[11px] font-semibold text-accent hover:underline cursor-pointer"
                      >
                        Forgot password?
                      </button>
                    )}
                  </span>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={mode === 'signup' ? 'At least 6 characters' : 'Your password'}
                      className="w-full rounded-lg border border-hairline bg-surface pl-3 pr-10 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-ink cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </label>
              )}

              {error && (
                <p className="text-xs font-semibold text-[color:var(--danger-text)] bg-[color:var(--danger-bg)] border border-[color:var(--danger-border)] rounded-lg px-3 py-2">
                  {error}
                </p>
              )}
              {info && (
                <div className="flex items-start gap-2 text-xs font-semibold status-success border rounded-lg px-3 py-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{info}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={busy}
                className="sticker-cta w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {busy && <Loader2 className="w-4 h-4 animate-spin" />}
                {mode === 'signup'
                  ? 'Create account'
                  : mode === 'reset'
                  ? 'Send reset link'
                  : 'Sign in'}
              </button>

              {mode === 'reset' && (
                <button
                  type="button"
                  onClick={() => {
                    setMode('signin');
                    setError(null);
                    setInfo(null);
                  }}
                  className="w-full text-center text-xs font-semibold text-ink-2 hover:text-ink pt-1 cursor-pointer"
                >
                  Back to sign in
                </button>
              )}
            </form>
          </>
        )}
      </div>
    </div>
  );
}
