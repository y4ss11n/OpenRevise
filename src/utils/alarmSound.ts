const ALARM_SOUND_URL = '/assets/aistudio/universfield-alarm-clock-ringing-229175_4dec99e8.mp3';

let sharedAlarmAudio: HTMLAudioElement | null = null;
let alarmPlaying = false;
const alarmListeners = new Set<(playing: boolean) => void>();

function notifyAlarmListeners(next: boolean): void {
  if (alarmPlaying === next) return;
  alarmPlaying = next;
  alarmListeners.forEach((fn) => fn(next));
}

export function isTimerAlarmPlaying(): boolean {
  return alarmPlaying;
}

export function subscribeAlarmState(listener: (playing: boolean) => void): () => void {
  alarmListeners.add(listener);
  return () => {
    alarmListeners.delete(listener);
  };
}

function getAlarmAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
  if (!sharedAlarmAudio) {
    const audio = new Audio(ALARM_SOUND_URL);
    audio.preload = 'auto';
    audio.volume = 0.85;
    audio.loop = true;
    audio.addEventListener('pause', () => {
      if (audio.paused) notifyAlarmListeners(false);
    });
    audio.addEventListener('play', () => {
      if (!audio.muted) notifyAlarmListeners(true);
    });
    sharedAlarmAudio = audio;
  }
  return sharedAlarmAudio;
}

/**
 * Unlocks audio playback on a user gesture (e.g., clicking Start) so browsers allow
 * the alarm clock sound to play reliably when a countdown finishes later.
 */
export function primeTimerAlarm(): void {
  try {
    const audio = getAlarmAudio();
    if (!audio) return;
    if (!audio.paused && !audio.muted) return;
    const prevMuted = audio.muted;
    audio.muted = true;
    audio.loop = false;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      void playPromise
        .then(() => {
          audio.pause();
          audio.currentTime = 0;
          audio.muted = prevMuted;
          audio.loop = true;
        })
        .catch(() => {
          audio.muted = prevMuted;
          audio.loop = true;
        });
    } else {
      audio.muted = prevMuted;
      audio.loop = true;
    }
  } catch {
    // ignore autoplay unlock errors
  }
}

/**
 * Plays the uploaded alarm clock ringing sound in a continuous loop until stopped.
 */
export function playTimerAlarm(): void {
  try {
    const audio = getAlarmAudio();
    if (!audio) return;
    audio.pause();
    audio.muted = false;
    audio.loop = true;
    audio.currentTime = 0;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      void playPromise.catch(() => {
        notifyAlarmListeners(false);
      });
    }
  } catch {
    notifyAlarmListeners(false);
  }
}

/**
 * Stops the looping alarm sound immediately (e.g. when resetting, restarting, or dismissing).
 */
export function stopTimerAlarm(): void {
  try {
    if (!sharedAlarmAudio) {
      notifyAlarmListeners(false);
      return;
    }
    sharedAlarmAudio.pause();
    sharedAlarmAudio.currentTime = 0;
    notifyAlarmListeners(false);
  } catch {
    notifyAlarmListeners(false);
  }
}
