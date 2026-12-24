export type PostKey = 'pos1' | 'pos2' | 'pos3' | 'pos4' | 'pos5';

export interface AppProgress {
  completedPosts: Record<PostKey, boolean>;
  quizCorrectCount: number;
  badgeUnlocked: boolean;
  audioEnabled: boolean;
}

const STORAGE_KEY = 'jelajah_harmoni_progress_v1';

export const DEFAULT_PROGRESS: AppProgress = {
  completedPosts: {
    pos1: false,
    pos2: false,
    pos3: false,
    pos4: false,
    pos5: false,
  },
  quizCorrectCount: 0,
  badgeUnlocked: false,
  audioEnabled: true,
};

export function loadProgress(): AppProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<AppProgress>;
    return {
      completedPosts: {
        ...DEFAULT_PROGRESS.completedPosts,
        ...(parsed.completedPosts ?? {}),
      },
      quizCorrectCount: typeof parsed.quizCorrectCount === 'number' ? parsed.quizCorrectCount : 0,
      badgeUnlocked: Boolean(parsed.badgeUnlocked),
      audioEnabled: typeof parsed.audioEnabled === 'boolean' ? parsed.audioEnabled : true,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: AppProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private mode errors gracefully
  }
}

export function countStars(completedPosts: Record<PostKey, boolean>): number {
  return Object.values(completedPosts).filter(Boolean).length;
}
