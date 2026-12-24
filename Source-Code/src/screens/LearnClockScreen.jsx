import { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2, Lightbulb, Sparkles } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import AnalogClock from '../components/AnalogClock.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { LESSON_TOPICS, LESSONS } from '../constants/lessons.js';
import { formatTime12 } from '../utils/timeLogic.js';

export default function LearnClockScreen({
  progress,
  onBack,
  onToggleSound,
  onCompleteLesson,
  onTap,
}) {
  const [lessonIndex, setLessonIndex] = useState(0);
  const [customClock, setCustomClock] = useState(null);

  const lesson = LESSONS[lessonIndex];
  const displayHour = customClock ? customClock.hour : lesson.hour;
  const displayMinute = customClock ? customClock.minute : lesson.minute;
  const isCompleted = progress.completedLessons.includes(lesson.id);

  function goToIndex(idx) {
    const safeIdx = Math.max(0, Math.min(LESSONS.length - 1, idx));
    setLessonIndex(safeIdx);
    setCustomClock(null);
    onTap?.();
  }

  function jumpToTopic(topicId) {
    const idx = LESSONS.findIndex((l) => l.topicId === topicId);
    if (idx >= 0) goToIndex(idx);
  }

  function handleExample(ex) {
    setCustomClock({ hour: ex.hour, minute: ex.minute });
    onTap?.();
  }

  return (
    <div className="min-h-screen pb-28">
      <PageHeader
        title="Learn the Clock"
        subtitle={`Lesson ${lessonIndex + 1} of ${LESSONS.length}`}
        stars={progress.stars}
        onBack={onBack}
        soundEnabled={progress.soundEnabled}
        onToggleSound={onToggleSound}
      />

      <main className="max-w-lg mx-auto px-4 pt-4 space-y-4 animate-pop-in">
        {/* Progress indicator */}
        <div className="bg-white/85 rounded-2xl p-3 border-2 border-[#DCEBFF]">
          <div className="flex justify-between items-center text-xs font-extrabold text-[#475569] mb-1.5">
            <span>Lessons Completed</span>
            <span className="text-[#2563EB]">
              {progress.completedLessons.length}/{LESSONS.length}
            </span>
          </div>
          <ProgressBar
            value={progress.completedLessons.length}
            max={LESSONS.length}
            colorClass="from-[#FBBF24] to-[#EC4899]"
            heightClass="h-3"
          />
        </div>

        {/* Topic pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {LESSON_TOPICS.map((t) => {
            const active = lesson.topicId === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => jumpToTopic(t.id)}
                className={`kid-btn shrink-0 px-3.5 py-2 rounded-full text-xs font-extrabold border-2 transition-all ${
                  active
                    ? 'bg-[#3B82F6] text-white border-[#2563EB] shadow-sm'
                    : 'bg-white text-[#475569] border-[#DCEBFF]'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Lesson card with large analogue clock */}
        <section className="kid-card rounded-[32px] bg-white border-2 border-[#DCEBFF] p-5 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-block text-[11px] font-extrabold text-[#7C3AED] bg-[#F3E8FF] px-2.5 py-0.5 rounded-full">
                {lesson.topicLabel}
              </span>
              <h2 className="font-display text-xl font-bold text-[#233252] mt-1 leading-tight">
                {lesson.title}
              </h2>
            </div>
            {isCompleted && (
              <span className="shrink-0 inline-flex items-center gap-1 bg-[#DCFCE7] text-[#15803D] text-[11px] font-extrabold px-2.5 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Done
              </span>
            )}
          </div>

          <div className="flex flex-col items-center">
            <AnalogClock
              hour={displayHour}
              minute={displayMinute}
              size={255}
              showMinuteLabels={lesson.showMinuteLabels}
              highlight={lesson.highlight}
            />

            {/* Hand legend & digital display */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              <span className="font-display text-2xl font-bold text-[#233252] bg-[#F0F7FF] border-2 border-[#BFDBFE] px-4 py-1 rounded-2xl">
                {formatTime12(displayHour, displayMinute)}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1D4ED8] bg-[#DBEAFE] px-2.5 py-1 rounded-full">
                <span className="w-3 h-1.5 rounded-full bg-[#3B82F6]" />
                Hour
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#BE185D] bg-[#FCE7F3] px-2.5 py-1 rounded-full">
                <span className="w-4 h-1.5 rounded-full bg-[#EC4899]" />
                Minute
              </span>
            </div>
          </div>

          {/* Simple explanation */}
          <p className="text-[15px] font-bold text-[#334155] leading-relaxed bg-[#F8FAFC] rounded-2xl p-3.5 border border-[#E2E8F0]">
            {lesson.explanation}
          </p>

          {/* Tip box */}
          <div className="flex items-start gap-2.5 bg-[#FFF9DB] border-2 border-[#FFE066] rounded-2xl p-3">
            <Lightbulb className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
            <p className="text-xs font-extrabold text-[#92400E] leading-snug">{lesson.tip}</p>
          </div>

          {/* Interactive example buttons */}
          <div>
            <p className="text-xs font-extrabold text-[#64748B] mb-2">Tap an example to see it on the clock:</p>
            <div className="flex flex-wrap gap-2">
              {lesson.examples.map((ex) => {
                const selected = displayHour === ex.hour && displayMinute === ex.minute;
                return (
                  <button
                    key={ex.label}
                    type="button"
                    onClick={() => handleExample(ex)}
                    className={`kid-btn font-display font-bold text-sm px-3.5 py-2 rounded-2xl border-2 ${
                      selected
                        ? 'bg-[#EC4899] text-white border-[#DB2777]'
                        : 'bg-[#FFF5FA] text-[#BE185D] border-[#FBCFE8]'
                    }`}
                  >
                    {ex.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mark Complete button */}
          <button
            type="button"
            onClick={() => onCompleteLesson(lesson)}
            disabled={isCompleted}
            className={`kid-btn w-full py-3 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2 border-2 ${
              isCompleted
                ? 'bg-[#DCFCE7] text-[#15803D] border-[#86EFAC] cursor-default'
                : 'bg-gradient-to-r from-[#22C55E] to-[#10B981] text-white border-[#16A34A] shadow-sm'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="w-5 h-5" />
                Lesson Completed! Great Job!
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                I Learned This! (+1 Star)
              </>
            )}
          </button>
        </section>

        {/* Previous / Next Lesson buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => goToIndex(lessonIndex - 1)}
            disabled={lessonIndex === 0}
            className="kid-btn py-3.5 px-4 rounded-2xl bg-white border-2 border-[#DCEBFF] font-display font-bold text-sm text-[#233252] flex items-center justify-center gap-1.5 disabled:opacity-45"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous Lesson
          </button>
          <button
            type="button"
            onClick={() => goToIndex(lessonIndex + 1)}
            disabled={lessonIndex === LESSONS.length - 1}
            className="kid-btn py-3.5 px-4 rounded-2xl bg-[#3B82F6] border-2 border-[#2563EB] font-display font-bold text-sm text-white flex items-center justify-center gap-1.5 disabled:opacity-45 shadow-sm"
          >
            Next Lesson
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </main>
    </div>
  );
}
