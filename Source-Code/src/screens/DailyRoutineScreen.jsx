import { useMemo, useState } from 'react';
import {
  Sunrise,
  Coffee,
  Backpack,
  Utensils,
  Gamepad2,
  Soup,
  Moon,
  Sparkles,
  Apple,
  BookOpen,
  Pencil,
  Bath,
  Star,
  CheckCircle2,
  RotateCcw,
  ArrowRight,
  Clock,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import ClockMascot from '../components/ClockMascot.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { ROUTINE_LEVELS } from '../constants/routines.js';

const ICON_MAP = {
  Sunrise,
  Coffee,
  Backpack,
  Utensils,
  Gamepad2,
  Soup,
  Moon,
  Sparkles,
  Apple,
  BookOpen,
  Pencil,
  Bath,
  Star,
};

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function DailyRoutineScreen({
  progress,
  onBack,
  onToggleSound,
  onRecordMatch,
  onCompleteLevel,
  onTap,
}) {
  const [levelIdx, setLevelIdx] = useState(0);
  const [seed, setSeed] = useState(1);
  const [selectedActivityId, setSelectedActivityId] = useState(null);
  const [selectedTimeId, setSelectedTimeId] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [draggedActivityId, setDraggedActivityId] = useState(null);

  const level = ROUTINE_LEVELS[levelIdx];
  const allMatched = matchedIds.length === level.items.length;

  const shuffledTimes = useMemo(() => {
    void seed;
    return shuffle(level.items);
  }, [level, seed]);

  function resetLevel(nextIdx = levelIdx) {
    setLevelIdx(nextIdx);
    setSeed((s) => s + 1);
    setSelectedActivityId(null);
    setSelectedTimeId(null);
    setMatchedIds([]);
    setScore(0);
    setMistakes(0);
    setFeedback(null);
    setDraggedActivityId(null);
    onTap?.();
  }

  function tryMatch(activityId, timeItemId) {
    if (!activityId || !timeItemId) return;
    if (matchedIds.includes(activityId) || matchedIds.includes(timeItemId)) return;

    const activity = level.items.find((i) => i.id === activityId);
    const timeItem = level.items.find((i) => i.id === timeItemId);
    const ok = activityId === timeItemId;

    setSelectedActivityId(null);
    setSelectedTimeId(null);
    setDraggedActivityId(null);

    if (ok) {
      const nextMatched = [...matchedIds, activityId];
      setMatchedIds(nextMatched);
      setScore((s) => s + 1);
      setFeedback({
        ok: true,
        text: `Great Job! ${activity.title} is at ${activity.timeLabel}!`,
      });
      onRecordMatch({ ok: true, label: `${activity.title} → ${activity.timeLabel}` });

      if (nextMatched.length === level.items.length) {
        onCompleteLevel(level.id, level.title, score + 1, level.items.length);
      }
    } else {
      setMistakes((m) => m + 1);
      setFeedback({
        ok: false,
        text: `Not quite! ${activity?.title} isn't at ${timeItem?.timeLabel}. Try again!`,
      });
      onRecordMatch({ ok: false, label: `${activity?.title} ≠ ${timeItem?.timeLabel}` });
    }
  }

  function handleSelectActivity(id) {
    if (matchedIds.includes(id)) return;
    onTap?.();
    if (selectedTimeId) {
      tryMatch(id, selectedTimeId);
    } else {
      setSelectedActivityId((prev) => (prev === id ? null : id));
    }
  }

  function handleSelectTime(id) {
    if (matchedIds.includes(id)) return;
    onTap?.();
    if (selectedActivityId) {
      tryMatch(selectedActivityId, id);
    } else {
      setSelectedTimeId((prev) => (prev === id ? null : id));
    }
  }

  return (
    <div className="min-h-screen pb-28">
      <PageHeader
        title="Daily Routine"
        subtitle={level.title}
        stars={progress.stars}
        onBack={onBack}
        soundEnabled={progress.soundEnabled}
        onToggleSound={onToggleSound}
      />

      <main className="max-w-lg mx-auto px-4 pt-4 space-y-4 animate-pop-in">
        {/* Level selector & score */}
        <section className="kid-card-sm rounded-3xl bg-white border-2 border-[#DCEBFF] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex gap-2">
              {ROUTINE_LEVELS.map((lv, idx) => (
                <button
                  key={lv.id}
                  type="button"
                  onClick={() => resetLevel(idx)}
                  className={`kid-btn text-xs font-extrabold px-3 py-1.5 rounded-full border-2 ${
                    idx === levelIdx
                      ? 'bg-[#22C55E] text-white border-[#16A34A]'
                      : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                  }`}
                >
                  Level {idx + 1}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-xs font-extrabold bg-[#FFF6CC] border-2 border-[#FFD966] text-[#92400E] px-2.5 py-1 rounded-full">
              <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
              {score}/{level.items.length}
            </div>
          </div>

          <ProgressBar
            value={matchedIds.length}
            max={level.items.length}
            colorClass="from-[#4ADE80] to-[#38BDF8]"
            heightClass="h-3"
          />
          <p className="text-xs font-bold text-[#64748B]">
            Tap an activity and its matching time (or drag an activity onto a time card!).
          </p>
        </section>

        {/* Feedback banner */}
        {feedback && !allMatched && (
          <div
            role="status"
            className={`animate-pop-in rounded-2xl p-3 border-2 text-center text-sm font-extrabold ${
              feedback.ok
                ? 'bg-[#DCFCE7] border-[#4ADE80] text-[#15803D]'
                : 'bg-[#FEF3C7] border-[#FBBF24] text-[#B45309]'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* Completion Celebration Card */}
        {allMatched ? (
          <section className="kid-card rounded-[32px] bg-gradient-to-br from-[#DCFCE7] via-[#FEF9C3] to-[#FCE7F3] border-2 border-white p-6 text-center space-y-4 animate-pop-in">
            <ClockMascot size={105} mood="excited" />
            <div>
              <h2 className="font-display text-2xl font-bold text-[#1E2B4D]">
                You're a Time Master!
              </h2>
              <p className="text-sm font-bold text-[#475569] mt-1">
                All {level.items.length} daily routines matched! Mistakes: {mistakes}
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 bg-white/85 px-4 py-2 rounded-full border-2 border-[#FFD966] font-display font-bold text-[#92400E]">
              <Star className="w-5 h-5 fill-[#F59E0B] text-[#F59E0B]" />+{level.items.length} Stars Earned!
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => resetLevel(levelIdx)}
                className="kid-btn py-3 rounded-2xl bg-white border-2 border-[#DCEBFF] font-display font-bold text-sm text-[#334155] flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                Try Again
              </button>
              <button
                type="button"
                onClick={() => resetLevel((levelIdx + 1) % ROUTINE_LEVELS.length)}
                className="kid-btn py-3 rounded-2xl bg-[#22C55E] border-2 border-[#16A34A] font-display font-bold text-sm text-white flex items-center justify-center gap-1.5 shadow-sm"
              >
                Next Level
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        ) : (
          <div className="grid grid-cols-2 gap-3 items-start">
            {/* Activity Cards Column */}
            <div className="space-y-2.5">
              <h3 className="font-display text-sm font-bold text-[#233252] text-center">
                Activities
              </h3>
              {level.items.map((item) => {
                const Icon = ICON_MAP[item.icon] || Clock;
                const isMatched = matchedIds.includes(item.id);
                const isSelected = selectedActivityId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    draggable={!isMatched}
                    onDragStart={() => setDraggedActivityId(item.id)}
                    onDragEnd={() => setDraggedActivityId(null)}
                    onClick={() => handleSelectActivity(item.id)}
                    disabled={isMatched}
                    className={`kid-btn w-full rounded-2xl p-2.5 border-2 text-left flex items-center gap-2 transition-all ${
                      isMatched
                        ? 'bg-[#DCFCE7] border-[#4ADE80] opacity-70'
                        : isSelected
                          ? 'bg-[#EFF6FF] border-[#3B82F6] ring-2 ring-[#93C5FD]'
                          : `${item.bg} ${item.border}`
                    }`}
                  >
                    <div className="w-9 h-9 shrink-0 rounded-xl bg-white/90 flex items-center justify-center shadow-sm">
                      {isMatched ? (
                        <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />
                      ) : (
                        <Icon className={`w-5 h-5 ${item.accent}`} strokeWidth={2.4} />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-xs text-[#233252] leading-tight truncate">
                        {item.title}
                      </p>
                      <p className="text-[10px] font-bold text-[#64748B] truncate">
                        {isMatched ? item.timeLabel : item.hint}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Time Cards Column */}
            <div className="space-y-2.5">
              <h3 className="font-display text-sm font-bold text-[#233252] text-center">
                Times
              </h3>
              {shuffledTimes.map((item) => {
                const isMatched = matchedIds.includes(item.id);
                const isSelected = selectedTimeId === item.id;
                return (
                  <button
                    key={`t-${item.id}`}
                    type="button"
                    onDragOver={(e) => {
                      if (!isMatched) e.preventDefault();
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (draggedActivityId) tryMatch(draggedActivityId, item.id);
                    }}
                    onClick={() => handleSelectTime(item.id)}
                    disabled={isMatched}
                    className={`kid-btn w-full h-[60px] rounded-2xl border-2 px-3 flex items-center justify-center gap-1.5 transition-all ${
                      isMatched
                        ? 'bg-[#DCFCE7] border-[#4ADE80] text-[#15803D] opacity-70'
                        : isSelected
                          ? 'bg-[#FDF2F8] border-[#EC4899] ring-2 ring-[#F9A8D4] text-[#BE185D]'
                          : 'bg-white border-[#CBD5E1] text-[#233252] hover:border-[#60A5FA]'
                    }`}
                  >
                    {isMatched ? (
                      <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    ) : (
                      <Clock className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    )}
                    <span className="font-display font-bold text-sm">{item.timeLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Try Again button while playing */}
        {!allMatched && (
          <button
            type="button"
            onClick={() => resetLevel(levelIdx)}
            className="kid-btn w-full py-3 rounded-2xl bg-white border-2 border-[#DCEBFF] text-[#475569] font-display font-bold text-sm flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            Shuffle & Try Again
          </button>
        )}
      </main>
    </div>
  );
}
