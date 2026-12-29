import type { UserProgress } from '../types/curriculum';

const STORAGE_KEY = 'gate_da_studio_progress_v1';

const getTodayStr = () => new Date().toISOString().slice(0, 10);

export const defaultProgress: UserProgress = {
  completedLessons: [],
  bookmarkedLessons: [],
  savedTips: [],
  notes: {},
  attempts: [],
  lastLessonId: undefined,
  streakDays: 1,
  lastStudyDate: getTodayStr(),
  theme: 'light',
};

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const today = getTodayStr();
    let streak = typeof parsed.streakDays === 'number' ? parsed.streakDays : 1;
    if (parsed.lastStudyDate && parsed.lastStudyDate !== today) {
      const prev = new Date(parsed.lastStudyDate).getTime();
      const now = new Date(today).getTime();
      const diffDays = Math.round((now - prev) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) streak += 1;
      else if (diffDays > 1) streak = 1;
    }
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      bookmarkedLessons: Array.isArray(parsed.bookmarkedLessons) ? parsed.bookmarkedLessons : [],
      savedTips: Array.isArray(parsed.savedTips) ? parsed.savedTips : [],
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts.slice(-500) : [],
      lastLessonId: parsed.lastLessonId,
      streakDays: streak,
      lastStudyDate: today,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
    };
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function exportProgressJson(progress: UserProgress): string {
  return JSON.stringify(progress, null, 2);
}
