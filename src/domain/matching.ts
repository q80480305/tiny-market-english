import type { FruitWord } from './words';

export type MatchRound = {
  items: FruitWord[];
  words: FruitWord[];
};

export type MatchSide = 'item' | 'word';

export type MatchOutcome = 'matched' | 'mismatch' | null;

export type MatchState = {
  round: MatchRound;
  selected: { side: MatchSide; id: string } | null;
  matchedIds: string[];
  mismatchIds: string[];
  lastOutcome: MatchOutcome;
};

export type MatchSelection = {
  state: MatchState;
  outcome: MatchOutcome;
};

const MATCHES_PER_ROUND = 3;

function seededRandom(seed: number): () => number {
  let value = Number.isFinite(seed) ? Math.trunc(seed) >>> 0 : 0;

  return () => {
    value = (value + 0x6d2b79f5) >>> 0;
    let mixed = value;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(values: T[], random: () => number): T[] {
  const result = [...values];

  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }

  return result;
}

function uniqueWords(pool: FruitWord[]): FruitWord[] {
  const ids = new Set<string>();
  const englishNames = new Set<string>();
  const illustrations = new Set<string>();

  return pool.filter((word) => {
    const id = word.id.trim();
    const english = word.english.trim().replace(/\s+/g, ' ').toLowerCase();
    if (!id || !english || ids.has(id) || englishNames.has(english) || illustrations.has(word.illustrationId)) return false;
    ids.add(id);
    englishNames.add(english);
    illustrations.add(word.illustrationId);
    return true;
  });
}

export function createMatchRound(pool: FruitWord[], seed: number): { items: FruitWord[]; words: FruitWord[] } {
  const random = seededRandom(seed);
  const chosen = shuffle(uniqueWords(pool), random).slice(0, MATCHES_PER_ROUND);

  return {
    items: shuffle(chosen, random),
    words: shuffle(chosen, random),
  };
}

export function createMatchState(round: MatchRound): MatchState {
  return {
    round,
    selected: null,
    matchedIds: [],
    mismatchIds: [],
    lastOutcome: null,
  };
}

export function chooseMatchCard(state: MatchState, side: MatchSide, id: string): MatchSelection {
  const cards = side === 'item' ? state.round.items : state.round.words;
  const validId = cards.some((word) => word.id === id);
  if (!validId || state.matchedIds.includes(id)) {
    return { state, outcome: null };
  }

  if (!state.selected) {
    return {
      state: { ...state, selected: { side, id }, mismatchIds: [], lastOutcome: null },
      outcome: null,
    };
  }

  if (state.selected.side === side) {
    if (state.selected.id === id) {
      return { state: { ...state, selected: null, mismatchIds: [], lastOutcome: null }, outcome: null };
    }

    return {
      state: { ...state, selected: { side, id }, mismatchIds: [], lastOutcome: null },
      outcome: null,
    };
  }

  const selectedId = state.selected.id;
  if (selectedId === id) {
    const matchedIds = [...state.matchedIds, id];
    return {
      state: { ...state, selected: null, matchedIds, mismatchIds: [], lastOutcome: 'matched' },
      outcome: 'matched',
    };
  }

  return {
    state: { ...state, selected: null, mismatchIds: [selectedId, id], lastOutcome: 'mismatch' },
    outcome: 'mismatch',
  };
}

export function clearMatchFeedback(state: MatchState): MatchState {
  if (!state.mismatchIds.length && state.lastOutcome !== 'mismatch') return state;
  return { ...state, mismatchIds: [], lastOutcome: null };
}

export function isMatchComplete(state: MatchState): boolean {
  return state.matchedIds.length === state.round.items.length;
}
