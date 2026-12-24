/**
 * Achievement badges required for ClockWise Kids.
 */

export const BADGES = [
  {
    id: 'time-beginner',
    title: 'Time Beginner',
    description: 'Complete your first lesson or earn 3 stars!',
    icon: 'Sprout',
    gradient: 'from-[#86EFAC] to-[#34D399]',
    textColor: 'text-[#065F46]',
    check: (p) => p.completedLessons.length >= 1 || p.stars >= 3,
    progressText: (p) =>
      p.completedLessons.length >= 1 || p.stars >= 3
        ? 'Unlocked!'
        : `${Math.min(p.stars, 3)}/3 stars`,
  },
  {
    id: 'clock-explorer',
    title: 'Clock Explorer',
    description: 'Finish 5 lessons and solve 3 practice clocks!',
    icon: 'Compass',
    gradient: 'from-[#93C5FD] to-[#60A5FA]',
    textColor: 'text-[#1E3A8A]',
    check: (p) => p.completedLessons.length >= 5 && p.practiceSolved >= 3,
    progressText: (p) => `${Math.min(p.completedLessons.length, 5)}/5 lessons · ${Math.min(p.practiceSolved, 3)}/3 practice`,
  },
  {
    id: 'time-champion',
    title: 'Time Champion',
    description: 'Complete a Time Challenge level or earn 20 stars!',
    icon: 'Trophy',
    gradient: 'from-[#FDE68A] to-[#FBBF24]',
    textColor: 'text-[#78350F]',
    check: (p) => p.completedChallengeLevels.length >= 1 || p.stars >= 20,
    progressText: (p) =>
      p.completedChallengeLevels.length >= 1 || p.stars >= 20
        ? 'Unlocked!'
        : `${Math.min(p.stars, 20)}/20 stars`,
  },
  {
    id: 'master-of-minutes',
    title: 'Master of Minutes',
    description: 'Complete all 3 Time Challenge levels (Easy, Medium & Hard)!',
    icon: 'Crown',
    gradient: 'from-[#F9A8D4] to-[#C084FC]',
    textColor: 'text-[#581C87]',
    check: (p) => p.completedChallengeLevels.length >= 3,
    progressText: (p) => `${Math.min(p.completedChallengeLevels.length, 3)}/3 levels`,
  },
];

export function evaluateUnlockedBadges(progress) {
  const existing = new Set(progress.unlockedBadges || []);
  const newlyUnlocked = [];
  for (const badge of BADGES) {
    if (!existing.has(badge.id) && badge.check(progress)) {
      existing.add(badge.id);
      newlyUnlocked.push(badge);
    }
  }
  return {
    unlockedIds: Array.from(existing),
    newlyUnlocked,
  };
}
