import { useCallback, useEffect, useState } from 'react';
import { Award } from 'lucide-react';
import HomeScreen from './screens/HomeScreen.jsx';
import LearnClockScreen from './screens/LearnClockScreen.jsx';
import PracticeClockScreen from './screens/PracticeClockScreen.jsx';
import DailyRoutineScreen from './screens/DailyRoutineScreen.jsx';
import TimeChallengeScreen from './screens/TimeChallengeScreen.jsx';
import ParentDashboardScreen from './screens/ParentDashboardScreen.jsx';
import BottomNav from './components/BottomNav.jsx';
import ConfettiBurst from './components/ConfettiBurst.jsx';
import { evaluateUnlockedBadges } from './constants/badges.js';
import {
  appendActivity,
  clearProgress,
  loadProgress,
  saveProgress,
} from './utils/storage.js';
import { playCorrect, playFanfare, playTap, playWrong } from './utils/sounds.js';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [progress, setProgress] = useState(() => loadProgress());
  const [confettiKey, setConfettiKey] = useState(0);
  const [badgeToast, setBadgeToast] = useState(null);

  // Persist every progress update automatically to localStorage
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Support Android/browser back button navigation cleanly
  useEffect(() => {
    window.history.replaceState({ screen: 'home' }, '');
    const handlePop = (e) => {
      const next = e.state?.screen || 'home';
      setScreen(next);
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  // Auto-hide badge toast
  useEffect(() => {
    if (!badgeToast) return undefined;
    const t = window.setTimeout(() => setBadgeToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [badgeToast]);

  const navigate = useCallback(
    (next) => {
      playTap(progress.soundEnabled);
      if (next === screen) return;
      setScreen(next);
      window.history.pushState({ screen: next }, '');
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [progress.soundEnabled, screen],
  );

  const goBack = useCallback(() => {
    playTap(progress.soundEnabled);
    if (screen === 'home') return;
    setScreen('home');
    window.history.replaceState({ screen: 'home' }, '');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [progress.soundEnabled, screen]);

  const updateProgressWithBadges = useCallback((updater, celebrate = false) => {
    setProgress((prev) => {
      const draft = updater(prev);
      const { unlockedIds, newlyUnlocked } = evaluateUnlockedBadges(draft);
      if (newlyUnlocked.length > 0) {
        setBadgeToast(newlyUnlocked[0]);
        setConfettiKey((k) => k + 1);
      } else if (celebrate) {
        setConfettiKey((k) => k + 1);
      }
      return {
        ...draft,
        unlockedBadges: unlockedIds,
      };
    });
  }, []);

  const handleToggleSound = useCallback(() => {
    setProgress((prev) => {
      const nextVal = !prev.soundEnabled;
      if (nextVal) playTap(true);
      return { ...prev, soundEnabled: nextVal };
    });
  }, []);

  const handleCompleteLesson = useCallback(
    (lesson) => {
      if (progress.completedLessons.includes(lesson.id)) return;
      playCorrect(progress.soundEnabled);
      updateProgressWithBadges((prev) => {
        if (prev.completedLessons.includes(lesson.id)) return prev;
        const topic = prev.topicStats[lesson.topicKey] || { attempted: 0, correct: 0 };
        return {
          ...prev,
          stars: prev.stars + 1,
          completedLessons: [...prev.completedLessons, lesson.id],
          topicStats: {
            ...prev.topicStats,
            [lesson.topicKey]: {
              attempted: topic.attempted + 1,
              correct: topic.correct + 1,
            },
          },
          recentActivities: appendActivity(prev.recentActivities, {
            title: `Lesson: ${lesson.title}`,
            detail: lesson.topicLabel,
            stars: 1,
          }),
        };
      }, true);
    },
    [progress.completedLessons, progress.soundEnabled, updateProgressWithBadges],
  );

  const handleRecordPractice = useCallback(
    ({ ok, topicKey, targetText, answerText }) => {
      if (ok) playCorrect(progress.soundEnabled);
      else playWrong(progress.soundEnabled);

      updateProgressWithBadges((prev) => {
        const topic = prev.topicStats[topicKey] || { attempted: 0, correct: 0 };
        return {
          ...prev,
          stars: prev.stars + (ok ? 1 : 0),
          practiceSolved: prev.practiceSolved + (ok ? 1 : 0),
          totalQuestionsAttempted: prev.totalQuestionsAttempted + 1,
          correctAnswers: prev.correctAnswers + (ok ? 1 : 0),
          incorrectAnswers: prev.incorrectAnswers + (ok ? 0 : 1),
          topicStats: {
            ...prev.topicStats,
            [topicKey]: {
              attempted: topic.attempted + 1,
              correct: topic.correct + (ok ? 1 : 0),
            },
          },
          recentActivities: appendActivity(prev.recentActivities, {
            title: ok ? `Practice Solved: ${targetText}` : `Practice Try: ${targetText}`,
            detail: ok ? 'Hands matched perfectly!' : `Set clock to ${answerText}`,
            stars: ok ? 1 : 0,
          }),
        };
      }, ok);
    },
    [progress.soundEnabled, updateProgressWithBadges],
  );

  const handleRecordRoutineMatch = useCallback(
    ({ ok, label }) => {
      if (ok) playCorrect(progress.soundEnabled);
      else playWrong(progress.soundEnabled);

      updateProgressWithBadges((prev) => {
        const topic = prev.topicStats.dailyRoutine || { attempted: 0, correct: 0 };
        return {
          ...prev,
          stars: prev.stars + (ok ? 1 : 0),
          totalQuestionsAttempted: prev.totalQuestionsAttempted + 1,
          correctAnswers: prev.correctAnswers + (ok ? 1 : 0),
          incorrectAnswers: prev.incorrectAnswers + (ok ? 0 : 1),
          topicStats: {
            ...prev.topicStats,
            dailyRoutine: {
              attempted: topic.attempted + 1,
              correct: topic.correct + (ok ? 1 : 0),
            },
          },
          recentActivities: appendActivity(prev.recentActivities, {
            title: ok ? 'Daily Routine Matched!' : 'Daily Routine Try',
            detail: label,
            stars: ok ? 1 : 0,
          }),
        };
      }, false);
    },
    [progress.soundEnabled, updateProgressWithBadges],
  );

  const handleCompleteRoutineLevel = useCallback(
    (levelId, title, score, total) => {
      playFanfare(progress.soundEnabled);
      updateProgressWithBadges((prev) => ({
        ...prev,
        completedRoutineLevels: prev.completedRoutineLevels.includes(levelId)
          ? prev.completedRoutineLevels
          : [...prev.completedRoutineLevels, levelId],
        recentActivities: appendActivity(prev.recentActivities, {
          title: `Completed ${title}`,
          detail: `Matched ${score}/${total} activities`,
          stars: 0,
        }),
      }), true);
    },
    [progress.soundEnabled, updateProgressWithBadges],
  );

  const handleRecordChallengeQuestion = useCallback(
    ({ ok, topicKey, prompt }) => {
      if (ok) playCorrect(progress.soundEnabled);
      else playWrong(progress.soundEnabled);

      updateProgressWithBadges((prev) => {
        const topic = prev.topicStats[topicKey] || { attempted: 0, correct: 0 };
        return {
          ...prev,
          stars: prev.stars + (ok ? 1 : 0),
          totalQuestionsAttempted: prev.totalQuestionsAttempted + 1,
          correctAnswers: prev.correctAnswers + (ok ? 1 : 0),
          incorrectAnswers: prev.incorrectAnswers + (ok ? 0 : 1),
          topicStats: {
            ...prev.topicStats,
            [topicKey]: {
              attempted: topic.attempted + 1,
              correct: topic.correct + (ok ? 1 : 0),
            },
          },
          recentActivities: appendActivity(prev.recentActivities, {
            title: ok ? 'Challenge Correct!' : 'Challenge Try',
            detail: prompt,
            stars: ok ? 1 : 0,
          }),
        };
      }, false);
    },
    [progress.soundEnabled, updateProgressWithBadges],
  );

  const handleFinishChallenge = useCallback(
    (levelId, title, score, total) => {
      playFanfare(progress.soundEnabled);
      updateProgressWithBadges((prev) => ({
        ...prev,
        completedChallengeLevels: prev.completedChallengeLevels.includes(levelId)
          ? prev.completedChallengeLevels
          : [...prev.completedChallengeLevels, levelId],
        bestChallengeScores: {
          ...prev.bestChallengeScores,
          [levelId]: Math.max(prev.bestChallengeScores?.[levelId] || 0, score),
        },
        recentActivities: appendActivity(prev.recentActivities, {
          title: `Quiz Done: ${title}`,
          detail: `Score ${score}/${total}`,
          stars: 0,
        }),
      }), true);
    },
    [progress.soundEnabled, updateProgressWithBadges],
  );

  const handleResetProgress = useCallback(() => {
    const fresh = clearProgress();
    setProgress(fresh);
    setBadgeToast(null);
  }, []);

  const handleTap = useCallback(() => playTap(progress.soundEnabled), [progress.soundEnabled]);

  return (
    <div className="min-h-screen w-full overflow-x-hidden relative">
      <ConfettiBurst trigger={confettiKey} />

      {/* Badge Unlocked Celebration Toast */}
      {badgeToast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-sm animate-pop-in">
          <div className="kid-card rounded-3xl bg-gradient-to-r from-[#FDE68A] to-[#FBCFE8] border-2 border-white p-3.5 flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/90 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 text-[#D97706]" />
            </div>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-[#92400E]">
                New Badge Unlocked!
              </p>
              <p className="font-display text-base font-bold text-[#233252]">
                {badgeToast.title}
              </p>
            </div>
          </div>
        </div>
      )}

      {screen === 'home' && (
        <HomeScreen
          progress={progress}
          onNavigate={navigate}
          onToggleSound={handleToggleSound}
        />
      )}
      {screen === 'learn' && (
        <LearnClockScreen
          progress={progress}
          onBack={goBack}
          onToggleSound={handleToggleSound}
          onCompleteLesson={handleCompleteLesson}
          onTap={handleTap}
        />
      )}
      {screen === 'practice' && (
        <PracticeClockScreen
          progress={progress}
          onBack={goBack}
          onToggleSound={handleToggleSound}
          onRecordPractice={handleRecordPractice}
          onTap={handleTap}
        />
      )}
      {screen === 'routine' && (
        <DailyRoutineScreen
          progress={progress}
          onBack={goBack}
          onToggleSound={handleToggleSound}
          onRecordMatch={handleRecordRoutineMatch}
          onCompleteLevel={handleCompleteRoutineLevel}
          onTap={handleTap}
        />
      )}
      {screen === 'challenge' && (
        <TimeChallengeScreen
          progress={progress}
          onBack={goBack}
          onToggleSound={handleToggleSound}
          onRecordQuestion={handleRecordChallengeQuestion}
          onFinishChallenge={handleFinishChallenge}
          onTap={handleTap}
        />
      )}
      {screen === 'parent' && (
        <ParentDashboardScreen
          progress={progress}
          onBack={goBack}
          onToggleSound={handleToggleSound}
          onResetProgress={handleResetProgress}
        />
      )}

      <BottomNav activeScreen={screen} onNavigate={navigate} />
    </div>
  );
}
