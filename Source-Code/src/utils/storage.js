/**
 * Offline localStorage persistence for ClockWise Kids.
 * Stores lessons, stars, badges, challenge results, routine progress,
 * topic performance, and recent learning activity.
 */

const STORAGE_KEY = 'clockwise_kids_progress_v1';

export const DEFAULT_PROGRESS = {
  stars: 0,
  completedLessons: [], // lesson ids
  completedRoutineLevels: [], // e.g. ['level-1', 'level-2']
  completedChallengeLevels: [], // e.g. ['easy', 'medium', 'hard']
  bestChallengeScores: {
    easy: 0,
    medium: 0,
    hard: 0,
  },
  practiceSolved: 0,
  totalQuestionsAttempted: 0,
  correctAnswers: 0,
  incorrectAnswers: 0,
  unlockedBadges: [], // badge ids
  topicStats: {
    clockBasics: { attempted: 0, correct: 0 },
    fullHours: { attempted: 0, correct: 0 },
    halfHours: { attempted: 0, correct: 0 },
    minutes: { attempted: 0, correct: 0 },
    dailyRoutine: { attempted: 0, correct: 0 },
    elapsedTime: { attempted: 0, correct: 0 },
  },
  recentActivities: [], // { id, title, detail, stars, timestamp }
  soundEnabled: true,
  lastUpdated: null,
};

function safeCloneDefault() {
  return JSON.parse(JSON.stringify(DEFAULT_PROGRESS));
}

export function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return safeCloneDefault();
    const parsed = JSON.parse(raw);
    const base = safeCloneDefault();
    return {
      ...base,
      ...parsed,
      bestChallengeScores: {
        ...base.bestChallengeScores,
        ...(parsed.bestChallengeScores || {}),
      },
      topicStats: {
        ...base.topicStats,
        ...(parsed.topicStats || {}),
      },
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      completedRoutineLevels: Array.isArray(parsed.completedRoutineLevels)
        ? parsed.completedRoutineLevels
        : [],
      completedChallengeLevels: Array.isArray(parsed.completedChallengeLevels)
        ? parsed.completedChallengeLevels
        : [],
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
      recentActivities: Array.isArray(parsed.recentActivities) ? parsed.recentActivities : [],
    };
  } catch {
    return safeCloneDefault();
  }
}

export function saveProgress(progress) {
  try {
    const payload = {
      ...progress,
      lastUpdated: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function clearProgress() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
  return safeCloneDefault();
}

export function appendActivity(list, entry) {
  const item = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    ...entry,
  };
  return [item, ...(list || [])].slice(0, 20);
}

export function computeOverallPercent(progress, totalLessons = 14) {
  const lessonScore = Math.min(1, (progress.completedLessons?.length || 0) / totalLessons);
  const routineScore = Math.min(1, (progress.completedRoutineLevels?.length || 0) / 2);
  const challengeScore = Math.min(1, (progress.completedChallengeLevels?.length || 0) / 3);
  const practiceScore = Math.min(1, (progress.practiceSolved || 0) / 5);
  return Math.round((lessonScore * 0.4 + routineScore * 0.2 + challengeScore * 0.25 + practiceScore * 0.15) * 100);
}

export function formatRelativeDate(isoString) {
  if (!isoString) return 'Just now';
  try {
    const date = new Date(isoString);
    const diffMs = Date.now() - date.getTime();
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  } catch {
    return 'Recently';
  }
}
