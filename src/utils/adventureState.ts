const STORAGE_KEY = 'her-day-adventure-v1';

export interface AdventureProgress {
  adventureStarted: boolean;
  completedStalls: boolean[];
  collectedRewards: string[];
  goldenKeyUnlocked: boolean;
  finalDestinationUnlocked: boolean;
  finalGiftOpened: boolean;
  totalScore: number;
}

const DEFAULT_STATE: AdventureProgress = {
  adventureStarted: false,
  completedStalls: [false, false, false, false, false, false],
  collectedRewards: [],
  goldenKeyUnlocked: false,
  finalDestinationUnlocked: false,
  finalGiftOpened: false,
  totalScore: 0,
};

export function loadAdventureProgress(): AdventureProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw) as Partial<AdventureProgress>;
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveAdventureProgress(state: AdventureProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

export function resetAdventureProgress(): AdventureProgress {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  return { ...DEFAULT_STATE };
}

export function markStallComplete(
  state: AdventureProgress,
  stallIndex: number,
  rewardId: string,
  score: number
): AdventureProgress {
  const next = { ...state };
  const completedStalls = [...state.completedStalls];
  completedStalls[stallIndex] = true;
  next.completedStalls = completedStalls;

  if (!next.collectedRewards.includes(rewardId)) {
    next.collectedRewards = [...next.collectedRewards, rewardId];
  }

  next.totalScore += score;

  if (completedStalls.every(Boolean)) {
    next.goldenKeyUnlocked = true;
    next.finalDestinationUnlocked = true;
  }

  return next;
}
