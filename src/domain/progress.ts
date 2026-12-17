import { ALL_WORDS } from './words';

const STORAGE_KEY = 'tiny-market-progress-v1';

export type Progress = {
  knownWords: string[];
  stars: number;
  rounds: number;
  soundOn: boolean;
};

const defaults: Progress = { knownWords: [], stars: 0, rounds: 0, soundOn: true };

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaults };
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return {
      knownWords: Array.isArray(parsed.knownWords) ? [...new Set(parsed.knownWords.filter((id): id is string => typeof id === 'string' && ALL_WORDS.some((word) => word.id === id)))] : [],
      stars: Number.isFinite(parsed.stars) ? Math.max(0, Number(parsed.stars)) : 0,
      rounds: Number.isFinite(parsed.rounds) ? Math.max(0, Number(parsed.rounds)) : 0,
      soundOn: typeof parsed.soundOn === 'boolean' ? parsed.soundOn : true,
    };
  } catch {
    return { ...defaults };
  }
}

export function saveProgress(progress: Progress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage can be disabled; the game remains playable for this visit.
  }
}

export function resetProgress(progress: Progress): Progress {
  const reset = { ...defaults, soundOn: progress.soundOn };
  saveProgress(reset);
  return reset;
}
