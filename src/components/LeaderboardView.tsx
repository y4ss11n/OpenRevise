import { useEffect, useState } from 'react';
import { AlertCircle, Flame, LogIn, RefreshCw, Trophy, UploadCloud } from 'lucide-react';
import { computeLevelFromPoints } from '../data/curriculum';
import { useStudy } from '../context/StudyContext';
import type { ExamBoard } from '../types/study';

export function LeaderboardView() {
  const {
    user,
    profile,
    leaderboard,
    leaderboardLoading,
    leaderboardError,
    signIn,
    refreshLeaderboard,
    syncNow,
    setActiveBoard,
    updateDisplayName,
    authError,
  } = useStudy();

  const [nameInput, setNameInput] = useState(profile.displayName);
  const [savingName, setSavingName] = useState(false);
  const [syncingScore, setSyncingScore] = useState(false);

  useEffect(() => {
    setNameInput(profile.displayName);
  }, [profile.displayName]);

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    setSavingName(true);
    try {
      await updateDisplayName(nameInput);
    } finally {
      setSavingName(false);
    }
  };

  const handleSyncAndRefresh = async () => {
    setSyncingScore(true);
    try {
      await syncNow();
    } finally {
      setSyncingScore(false);
    }
  };

  const formatBoardLabel = (val: string) => {
    if (val === 'EDX') return 'Edexcel';
    if (val === 'CAIE') return 'Cambridge CAIE';
    if (val === '0450') return 'CAIE 0450';
    if (val === '7115') return 'CAIE 7115';
    return val;
  };

  const activeBoardPref: ExamBoard = profile.targetExam === 'EDX' ? 'EDX' : 'CAIE';
  const myRankIndex = user ? leaderboard.findIndex((row) => row.uid === user.uid) : -1;
  const myLevel = computeLevelFromPoints(profile.points);

  return (
    <div className="space-y-6">
      <div className="bg-surface border border-hairline rounded-xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-xl font-bold text-ink">Student Leaderboard</h1>
          <p className="text-xs text-ink-2">
            Earn XP across all 20 IGCSE &amp; Edexcel subjects by marking topics studied (+25), mastering flashcards (+10), scoring on quizzes, and completing the Daily 5 Challenge.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          {user && (
            <button
              type="button"
              onClick={() => void handleSyncAndRefresh()}
              disabled={syncingScore || leaderboardLoading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg btn-accent text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              <UploadCloud className="w-3.5 h-3.5" />
              {syncingScore ? 'Syncing...' : 'Sync My Score'}
            </button>
          )}
          <button
            type="button"
            onClick={() => void refreshLeaderboard()}
            disabled={leaderboardLoading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-hairline bg-surface hover-bg-subtle text-xs font-medium text-ink-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${leaderboardLoading ? 'animate-spin' : ''}`} />
            Refresh Ranks
          </button>
        </div>
      </div>

      {/* Your Standing Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="bg-surface border border-hairline rounded-xl p-4">
          <p className="text-[11px] font-medium text-ink-muted">Your Rank</p>
          <p className="text-lg font-bold text-ink mt-0.5 tabular-nums">
            {user
              ? myRankIndex >= 0
                ? `#${myRankIndex + 1} of ${leaderboard.length}`
                : 'Syncing...'
              : 'Guest'}
          </p>
        </div>
        <div className="bg-surface border border-hairline rounded-xl p-4">
          <p className="text-[11px] font-medium text-ink-muted">Total Points</p>
          <p className="text-lg font-bold text-ink mt-0.5 tabular-nums">{profile.points} pts</p>
        </div>
        <div className="bg-surface border border-hairline rounded-xl p-4">
          <p className="text-[11px] font-medium text-ink-muted">Level</p>
          <p className="text-lg font-bold text-ink mt-0.5 tabular-nums">
            Lv.{myLevel.level} · {myLevel.title}
          </p>
        </div>
        <div className="bg-surface border border-hairline rounded-xl p-4">
          <p className="text-[11px] font-medium text-ink-muted">Topics Studied</p>
          <p className="text-lg font-bold text-ink mt-0.5 tabular-nums">{profile.topicsMastered}</p>
        </div>
        <div className="bg-surface border border-hairline rounded-xl p-4">
          <p className="text-[11px] font-medium text-ink-muted">Daily Streak</p>
          <p className="text-lg font-bold text-ink mt-0.5 tabular-nums inline-flex items-center gap-1">
            <Flame className="w-4 h-4 text-amber-500" />
            {profile.streak}d
          </p>
        </div>
      </div>

      {/* Account / Profile Sync Panel */}
      {!user ? (
        <div className="bg-surface border border-hairline rounded-xl p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-ink">
              Join your colleagues on the live leaderboard
            </h2>
            <p className="text-sm text-ink-2">
              Your local progress ({profile.points} pts) will automatically carry over when you sign in with Google.
            </p>
            {authError && (
              <p className="text-xs text-red-500 pt-1">{authError}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => void signIn()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg btn-accent text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            Sign In with Google
          </button>
        </div>
      ) : (
        <div className="bg-surface border border-hairline rounded-xl p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <form onSubmit={(e) => void handleSaveName(e)} className="flex flex-wrap items-center gap-2.5">
            <label htmlFor="display-name-input" className="text-xs font-semibold text-ink-2">
              Leaderboard Name
            </label>
            <input
              id="display-name-input"
              type="text"
              maxLength={80}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="px-3 py-1.5 text-xs bg-surface border border-hairline rounded-lg text-ink w-48"
            />
            <button
              type="submit"
              disabled={savingName}
              className="px-3 py-1.5 rounded-lg btn-accent text-xs font-medium cursor-pointer disabled:opacity-60"
            >
              {savingName ? 'Saving...' : 'Update Name'}
            </button>
          </form>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-ink-2">Exam Board:</span>
            {(['CAIE', 'EDX'] as ExamBoard[]).map((board) => (
              <button
                key={board}
                type="button"
                onClick={() => setActiveBoard(board)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  activeBoardPref === board
                    ? 'btn-accent'
                    : 'bg-surface border-hairline text-ink-2 hover-bg-subtle'
                }`}
              >
                {board === 'CAIE' ? 'Cambridge CAIE' : 'Pearson Edexcel'}
              </button>
            ))}
          </div>
        </div>
      )}

      {leaderboardError && (
        <div className="rounded-xl border status-danger p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-start gap-2.5 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Live leaderboard sync issue</p>
              <p className="opacity-90 mt-0.5">{leaderboardError}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void refreshLeaderboard()}
            className="px-3 py-1.5 rounded-lg border border-current text-xs font-semibold cursor-pointer self-start sm:self-auto"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Leaderboard Table */}
      <div className="bg-surface border border-hairline rounded-xl overflow-hidden">
        {leaderboardLoading && leaderboard.length === 0 ? (
          <div className="p-8 space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-10 bg-subtle rounded-lg animate-pulse" />
            ))}
          </div>
        ) : leaderboard.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <Trophy className="w-8 h-8 text-ink-muted mx-auto" />
            <h2 className="text-base font-bold text-ink">
              Be the first student on the board
            </h2>
            <p className="text-sm text-ink-2">
              {user
                ? 'Click "Sync My Score" above or complete a topic, flashcard, or quiz to post your rank.'
                : 'Sign in with Google and complete a topic or quiz to claim the #1 spot.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-subtle border-b border-hairline text-xs font-semibold text-ink-2">
                  <th className="py-3 px-4 w-16">Rank</th>
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-4">Board</th>
                  <th className="py-3 px-4">Level</th>
                  <th className="py-3 px-4 text-right">Topics</th>
                  <th className="py-3 px-4 text-right">Quizzes</th>
                  <th className="py-3 px-4 text-right">Streak</th>
                  <th className="py-3 px-4 text-right">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[color:var(--border-hairline)]">
                {leaderboard.map((row, idx) => {
                  const isMe = user?.uid === row.uid;
                  const lvl = computeLevelFromPoints(row.points);
                  return (
                    <tr
                      key={row.uid}
                      className={isMe ? 'bg-accent-soft' : 'hover-bg-subtle'}
                    >
                      <td className="py-3 px-4 font-mono text-xs font-bold text-ink-2 tabular-nums">
                        #{idx + 1}
                      </td>
                      <td className="py-3 px-4 font-semibold text-ink">
                        {row.displayName}
                        {isMe && (
                          <span className="ml-2 text-xs font-medium text-accent">
                            (You)
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-ink-2 tabular-nums">
                        {formatBoardLabel(row.targetExam)}
                      </td>
                      <td className="py-3 px-4 text-xs text-ink-2">
                        Lv.{lvl.level} · {lvl.title}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-xs text-ink-2 tabular-nums">
                        {row.topicsMastered}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-xs text-ink-2 tabular-nums">
                        {row.quizzesCompleted}
                      </td>
                      <td className="py-3 px-4 text-right text-xs text-ink-2 tabular-nums">
                        <span className="inline-flex items-center justify-end gap-1">
                          <Flame className="w-3.5 h-3.5 text-amber-500" />
                          {row.streak}d
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-sm font-bold text-ink tabular-nums">
                        {row.points} pts
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
