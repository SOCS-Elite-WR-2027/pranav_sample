import { useEffect, useState } from 'react';
import {
  Trophy,
  Timer,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Star,
  Sparkles,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import AnalogClock from '../components/AnalogClock.jsx';
import ClockMascot from '../components/ClockMascot.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { CHALLENGE_LEVELS, generateChallengeQuestions } from '../constants/challenges.js';

export default function TimeChallengeScreen({
  progress,
  onBack,
  onToggleSound,
  onRecordQuestion,
  onFinishChallenge,
  onTap,
}) {
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [pickedOption, setPickedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (!selectedLevel || !timerEnabled || finished || timeLeft <= 0) return undefined;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [selectedLevel, timerEnabled, finished, timeLeft]);

  useEffect(() => {
    if (selectedLevel && timerEnabled && !finished && timeLeft === 0) {
      setFinished(true);
      onFinishChallenge(selectedLevel.id, selectedLevel.title, score, questions.length);
    }
  }, [selectedLevel, timerEnabled, finished, timeLeft, score, questions.length, onFinishChallenge]);

  function startLevel(level) {
    onTap?.();
    const qs = generateChallengeQuestions(level.id);
    setSelectedLevel(level);
    setQuestions(qs);
    setQIndex(0);
    setPickedOption(null);
    setScore(0);
    setFinished(false);
    setTimeLeft(level.timerSeconds);
  }

  function handleAnswer(option) {
    if (pickedOption !== null) return;
    const q = questions[qIndex];
    const ok = option === q.answer;
    setPickedOption(option);
    if (ok) setScore((s) => s + 1);
    onRecordQuestion({
      ok,
      topicKey: q.topicKey,
      prompt: q.prompt,
      answer: option,
    });
  }

  function handleNext() {
    onTap?.();
    if (qIndex + 1 >= questions.length) {
      setFinished(true);
      onFinishChallenge(selectedLevel.id, selectedLevel.title, score, questions.length);
    } else {
      setQIndex((i) => i + 1);
      setPickedOption(null);
    }
  }

  function backToLevels() {
    onTap?.();
    setSelectedLevel(null);
    setFinished(false);
    setPickedOption(null);
  }

  // Level picker screen
  if (!selectedLevel) {
    return (
      <div className="min-h-screen pb-28">
        <PageHeader
          title="Time Challenge"
          subtitle="Pick a level & win stars!"
          stars={progress.stars}
          onBack={onBack}
          soundEnabled={progress.soundEnabled}
          onToggleSound={onToggleSound}
        />

        <main className="max-w-lg mx-auto px-4 pt-4 space-y-4 animate-pop-in">
          <div className="kid-card rounded-[28px] bg-gradient-to-br from-[#F3E8FF] to-[#DBEAFE] border-2 border-white p-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-[#1E2B4D]">
                Ready for a Quiz?
              </h2>
              <p className="text-xs font-bold text-[#475569] mt-1">
                Earn 1 star for every right answer and unlock badges!
              </p>

              <button
                type="button"
                onClick={() => setTimerEnabled((v) => !v)}
                className={`kid-btn mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1.5 rounded-full border-2 ${
                  timerEnabled
                    ? 'bg-[#EC4899] text-white border-[#DB2777]'
                    : 'bg-white text-[#475569] border-[#CBD5E1]'
                }`}
              >
                <Timer className="w-3.5 h-3.5" />
                Timer: {timerEnabled ? 'ON' : 'OFF'}
              </button>
            </div>
            <ClockMascot size={78} mood="happy" className="shrink-0" />
          </div>

          <div className="space-y-3">
            {CHALLENGE_LEVELS.map((level) => {
              const best = progress.bestChallengeScores?.[level.id] || 0;
              const done = progress.completedChallengeLevels.includes(level.id);
              return (
                <div
                  key={level.id}
                  onClick={() => startLevel(level)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      startLevel(level);
                    }
                  }}
                  className={`kid-card-sm rounded-[28px] ${level.cardBg} border-2 ${level.border} p-4 cursor-pointer active:scale-[0.985] transition-transform`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-13 h-13 shrink-0 rounded-2xl bg-gradient-to-br ${level.color} flex items-center justify-center shadow-sm`}
                      >
                        <Trophy className="w-6 h-6 text-white" strokeWidth={2.5} />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-extrabold uppercase tracking-wide bg-white/80 px-2 py-0.5 rounded-full text-[#334155]">
                            {level.badge}
                          </span>
                          {done && (
                            <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold bg-[#DCFCE7] text-[#15803D] px-2 py-0.5 rounded-full">
                              <CheckCircle2 className="w-3 h-3" />
                              Cleared
                            </span>
                          )}
                        </div>
                        <h3 className={`font-display text-lg font-bold ${level.text} mt-0.5`}>
                          {level.title}
                        </h3>
                        <p className="text-xs font-bold text-[#475569]">{level.subtitle}</p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="inline-flex items-center gap-1 text-xs font-extrabold text-[#92400E] bg-white/80 px-2.5 py-1 rounded-full">
                        <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                        Best: {best}/7
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    );
  }

  // Results screen
  if (finished) {
    const pct = questions.length ? Math.round((score / questions.length) * 100) : 0;
    const msg =
      pct >= 85
        ? "You're a Time Master!"
        : pct >= 55
          ? 'Amazing! Great Job!'
          : 'Keep Learning! You Can Do It!';
    const nextIdx = CHALLENGE_LEVELS.findIndex((l) => l.id === selectedLevel.id) + 1;
    const nextLevel = CHALLENGE_LEVELS[nextIdx] || null;

    return (
      <div className="min-h-screen pb-28">
        <PageHeader
          title="Challenge Results"
          subtitle={selectedLevel.title}
          stars={progress.stars}
          onBack={backToLevels}
          soundEnabled={progress.soundEnabled}
          onToggleSound={onToggleSound}
        />

        <main className="max-w-lg mx-auto px-4 pt-6 animate-pop-in">
          <section className="kid-card rounded-[32px] bg-gradient-to-br from-[#FFF5CC] via-[#FCE7F3] to-[#DCEEFF] border-2 border-white p-6 text-center space-y-4">
            <ClockMascot size={115} mood={pct >= 55 ? 'excited' : 'encourage'} />

            <div>
              <span className="inline-flex items-center gap-1 bg-white/85 px-3 py-1 rounded-full text-xs font-extrabold text-[#7C3AED]">
                <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                {selectedLevel.title}
              </span>
              <h2 className="font-display text-2xl font-bold text-[#1E2B4D] mt-2">{msg}</h2>
            </div>

            <div className="bg-white/85 rounded-3xl p-4 grid grid-cols-3 gap-2 border-2 border-white">
              <div>
                <p className="font-display text-2xl font-bold text-[#16A34A]">{score}</p>
                <p className="text-[11px] font-extrabold text-[#64748B]">Correct</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#EC4899]">
                  {Math.max(0, questions.length - score)}
                </p>
                <p className="text-[11px] font-extrabold text-[#64748B]">Missed</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#3B82F6]">{pct}%</p>
                <p className="text-[11px] font-extrabold text-[#64748B]">Score</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => startLevel(selectedLevel)}
                className="kid-btn py-3 rounded-2xl bg-white border-2 border-[#DCEBFF] font-display font-bold text-sm text-[#334155] flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                Play Again
              </button>
              {nextLevel ? (
                <button
                  type="button"
                  onClick={() => startLevel(nextLevel)}
                  className="kid-btn py-3 rounded-2xl bg-[#8B5CF6] border-2 border-[#7C3AED] font-display font-bold text-sm text-white flex items-center justify-center gap-1.5 shadow-sm"
                >
                  Next Level
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={backToLevels}
                  className="kid-btn py-3 rounded-2xl bg-[#3B82F6] border-2 border-[#2563EB] font-display font-bold text-sm text-white"
                >
                  All Levels
                </button>
              )}
            </div>
          </section>
        </main>
      </div>
    );
  }

  // Active question screen
  const question = questions[qIndex];
  const isCorrect = pickedOption === question.answer;

  return (
    <div className="min-h-screen pb-28">
      <PageHeader
        title={selectedLevel.title}
        subtitle={`Question ${qIndex + 1} of ${questions.length}`}
        stars={progress.stars}
        onBack={backToLevels}
        soundEnabled={progress.soundEnabled}
        onToggleSound={onToggleSound}
      />

      <main className="max-w-lg mx-auto px-4 pt-4 space-y-4 animate-pop-in">
        {/* Progress & timer */}
        <div className="bg-white/90 rounded-2xl p-3 border-2 border-[#DCEBFF] space-y-2">
          <div className="flex items-center justify-between text-xs font-extrabold text-[#475569]">
            <span>Score: {score}/{questions.length}</span>
            {timerEnabled && (
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full ${
                  timeLeft <= 15 ? 'bg-[#FEE2E2] text-[#DC2626]' : 'bg-[#EFF6FF] text-[#2563EB]'
                }`}
              >
                <Timer className="w-3.5 h-3.5" />
                {timeLeft}s
              </span>
            )}
          </div>
          <ProgressBar
            value={qIndex + (pickedOption ? 1 : 0)}
            max={questions.length}
            colorClass="from-[#A78BFA] to-[#EC4899]"
            heightClass="h-3"
          />
        </div>

        {/* Question card */}
        <section className="kid-card rounded-[32px] bg-white border-2 border-[#DCEBFF] p-5 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#233252] text-center leading-snug">
            {question.prompt}
          </h2>

          {question.clock && (
            <div className="flex justify-center">
              <AnalogClock
                hour={question.clock.hour}
                minute={question.clock.minute}
                size={205}
                showMinuteLabels={question.clock.showMinuteLabels}
                highlight={question.clock.highlight || 'none'}
              />
            </div>
          )}

          {/* Options */}
          <div className="grid grid-cols-2 gap-2.5">
            {question.options.map((opt) => {
              const isPicked = pickedOption === opt;
              const isRight = opt === question.answer;
              let style = 'bg-[#F8FAFC] border-[#CBD5E1] text-[#233252] hover:border-[#60A5FA]';
              if (pickedOption !== null) {
                if (isRight) {
                  style = 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]';
                } else if (isPicked && !isRight) {
                  style = 'bg-[#FEE2E2] border-[#F87171] text-[#B91C1C]';
                } else {
                  style = 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8]';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleAnswer(opt)}
                  disabled={pickedOption !== null}
                  className={`kid-btn min-h-[54px] rounded-2xl border-2 px-3 py-2.5 font-display font-bold text-base flex items-center justify-center gap-1.5 transition-all ${style}`}
                >
                  {pickedOption !== null && isRight && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  {pickedOption !== null && isPicked && !isRight && <XCircle className="w-4 h-4 shrink-0" />}
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Feedback + explanation */}
          {pickedOption !== null && (
            <div
              className={`animate-pop-in rounded-2xl p-3.5 border-2 space-y-1 ${
                isCorrect
                  ? 'bg-[#DCFCE7] border-[#4ADE80] text-[#166534]'
                  : 'bg-[#FEF3C7] border-[#FBBF24] text-[#92400E]'
              }`}
            >
              <p className="font-display font-bold text-base">
                {isCorrect ? 'Amazing! Correct Answer! (+1 Star)' : 'Good try! Let\'s learn:'}
              </p>
              <p className="text-xs font-bold leading-snug">{question.explanation}</p>
            </div>
          )}

          {pickedOption !== null && (
            <button
              type="button"
              onClick={handleNext}
              className="kid-btn w-full py-3.5 rounded-2xl bg-[#8B5CF6] border-2 border-[#7C3AED] text-white font-display font-bold text-base flex items-center justify-center gap-1.5 shadow-sm"
            >
              {qIndex + 1 >= questions.length ? 'See My Results' : 'Next Question'}
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </section>
      </main>
    </div>
  );
}
