import { useState } from 'react';
import { Shuffle, RotateCcw, CheckCircle2, Minus, Plus, Eye, EyeOff } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import AnalogClock from '../components/AnalogClock.jsx';
import ClockMascot from '../components/ClockMascot.jsx';
import { addMinutes12, formatTime12, normalizeHour12, timesMatch } from '../utils/timeLogic.js';

const TARGET_BANK = [
  { hour: 4, minute: 30, topicKey: 'halfHours' },
  { hour: 3, minute: 0, topicKey: 'fullHours' },
  { hour: 7, minute: 0, topicKey: 'fullHours' },
  { hour: 1, minute: 30, topicKey: 'halfHours' },
  { hour: 6, minute: 15, topicKey: 'minutes' },
  { hour: 9, minute: 45, topicKey: 'minutes' },
  { hour: 2, minute: 30, topicKey: 'halfHours' },
  { hour: 10, minute: 0, topicKey: 'fullHours' },
  { hour: 5, minute: 20, topicKey: 'minutes' },
  { hour: 8, minute: 35, topicKey: 'minutes' },
  { hour: 11, minute: 15, topicKey: 'minutes' },
  { hour: 12, minute: 30, topicKey: 'halfHours' },
];

function pickRandomTarget(prev) {
  const pool = prev
    ? TARGET_BANK.filter((t) => t.hour !== prev.hour || t.minute !== prev.minute)
    : TARGET_BANK;
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function PracticeClockScreen({
  progress,
  onBack,
  onToggleSound,
  onRecordPractice,
  onTap,
}) {
  const [target, setTarget] = useState(TARGET_BANK[0]); // "Can you show 4:30?"
  const [clock, setClock] = useState({ hour: 12, minute: 0 });
  const [showDigital, setShowDigital] = useState(true);
  const [feedback, setFeedback] = useState(null); // { ok: boolean, message: string }
  const [showMinuteLabels, setShowMinuteLabels] = useState(true);

  function handleRandomTime() {
    setTarget(pickRandomTarget(target));
    setClock({ hour: 12, minute: 0 });
    setFeedback(null);
    onTap?.();
  }

  function handleReset() {
    setClock({ hour: 12, minute: 0 });
    setFeedback(null);
    onTap?.();
  }

  function handleCheck() {
    const ok = timesMatch(clock.hour, clock.minute, target.hour, target.minute, 0);
    if (ok) {
      setFeedback({
        ok: true,
        message: 'Amazing! Correct Answer!',
      });
    } else {
      setFeedback({
        ok: false,
        message: 'Try Again! You Can Do It!',
      });
    }
    onRecordPractice({
      ok,
      topicKey: target.topicKey,
      targetText: formatTime12(target.hour, target.minute),
      answerText: formatTime12(clock.hour, clock.minute),
    });
  }

  function nudgeHour(delta) {
    setClock((c) => ({ hour: normalizeHour12(c.hour + delta), minute: c.minute }));
    setFeedback(null);
    onTap?.();
  }

  function nudgeMinute(delta) {
    setClock((c) => addMinutes12(c.hour, c.minute, delta));
    setFeedback(null);
    onTap?.();
  }

  return (
    <div className="min-h-screen pb-28">
      <PageHeader
        title="Practice Time"
        subtitle="Drag the clock hands!"
        stars={progress.stars}
        onBack={onBack}
        soundEnabled={progress.soundEnabled}
        onToggleSound={onToggleSound}
      />

      <main className="max-w-lg mx-auto px-4 pt-4 space-y-4 animate-pop-in">
        {/* Prompt Card */}
        <section className="kid-card rounded-[28px] bg-gradient-to-r from-[#DCEEFF] to-[#F3E8FF] border-2 border-white p-4 flex items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#5B21B6]">
              Practice Challenge
            </span>
            <h2 className="font-display text-2xl font-bold text-[#1E2B4D] leading-tight mt-0.5">
              Can you show {formatTime12(target.hour, target.minute)}?
            </h2>
            <p className="text-xs font-bold text-[#475569] mt-1">
              Touch & drag the <span className="text-[#2563EB]">blue hour</span> and{' '}
              <span className="text-[#DB2777]">pink minute</span> hands!
            </p>
          </div>
          <ClockMascot
            size={68}
            mood={feedback ? (feedback.ok ? 'excited' : 'encourage') : 'thinking'}
            className="shrink-0"
          />
        </section>

        {/* Interactive Clock Card */}
        <section className="kid-card rounded-[32px] bg-white border-2 border-[#DCEBFF] p-4 flex flex-col items-center space-y-3">
          <AnalogClock
            hour={clock.hour}
            minute={clock.minute}
            size={275}
            interactive
            snapMinuteStep={5}
            showMinuteLabels={showMinuteLabels}
            onChange={(next) => {
              setClock(next);
              setFeedback(null);
            }}
          />

          {/* Digital readout + helper toggles */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full">
            <div className="bg-[#FFF5FA] border-2 border-[#FBCFE8] rounded-2xl px-4 py-1.5 flex items-center gap-2">
              <span className="text-xs font-extrabold text-[#BE185D]">Your Clock:</span>
              <span className="font-display text-2xl font-bold text-[#233252]">
                {showDigital ? formatTime12(clock.hour, clock.minute) : '--:--'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowDigital((v) => !v)}
              className="kid-btn px-3 py-2 rounded-2xl bg-[#F1F5F9] border-2 border-[#E2E8F0] text-xs font-extrabold text-[#475569] flex items-center gap-1"
            >
              {showDigital ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showDigital ? 'Hide' : 'Show'}
            </button>

            <button
              type="button"
              onClick={() => setShowMinuteLabels((v) => !v)}
              className={`kid-btn px-3 py-2 rounded-2xl border-2 text-xs font-extrabold ${
                showMinuteLabels
                  ? 'bg-[#FCE7F3] border-[#F9A8D4] text-[#BE185D]'
                  : 'bg-[#F1F5F9] border-[#E2E8F0] text-[#475569]'
              }`}
            >
              5m Hints
            </button>
          </div>

          {/* Fine touch buttons (helpful backup for tiny screens) */}
          <div className="grid grid-cols-2 gap-2.5 w-full pt-1">
            <div className="bg-[#EFF6FF] border-2 border-[#BFDBFE] rounded-2xl p-2 flex items-center justify-between">
              <button
                type="button"
                onClick={() => nudgeHour(-1)}
                className="kid-btn w-9 h-9 rounded-xl bg-white border border-[#93C5FD] text-[#2563EB] flex items-center justify-center"
                aria-label="Subtract 1 hour"
              >
                <Minus className="w-4 h-4" strokeWidth={3} />
              </button>
              <span className="font-display text-xs font-bold text-[#1D4ED8]">Hour</span>
              <button
                type="button"
                onClick={() => nudgeHour(1)}
                className="kid-btn w-9 h-9 rounded-xl bg-white border border-[#93C5FD] text-[#2563EB] flex items-center justify-center"
                aria-label="Add 1 hour"
              >
                <Plus className="w-4 h-4" strokeWidth={3} />
              </button>
            </div>

            <div className="bg-[#FDF2F8] border-2 border-[#FBCFE8] rounded-2xl p-2 flex items-center justify-between">
              <button
                type="button"
                onClick={() => nudgeMinute(-5)}
                className="kid-btn w-9 h-9 rounded-xl bg-white border border-[#F9A8D4] text-[#DB2777] flex items-center justify-center"
                aria-label="Subtract 5 minutes"
              >
                <Minus className="w-4 h-4" strokeWidth={3} />
              </button>
              <span className="font-display text-xs font-bold text-[#BE185D]">5 Min</span>
              <button
                type="button"
                onClick={() => nudgeMinute(5)}
                className="kid-btn w-9 h-9 rounded-xl bg-white border border-[#F9A8D4] text-[#DB2777] flex items-center justify-center"
                aria-label="Add 5 minutes"
              >
                <Plus className="w-4 h-4" strokeWidth={3} />
              </button>
            </div>
          </div>
        </section>

        {/* Feedback banner */}
        {feedback && (
          <div
            role="status"
            className={`animate-pop-in rounded-3xl p-4 border-2 text-center font-display font-bold text-lg ${
              feedback.ok
                ? 'bg-[#DCFCE7] border-[#4ADE80] text-[#15803D]'
                : 'bg-[#FEF3C7] border-[#FBBF24] text-[#B45309]'
            }`}
          >
            {feedback.message}
            {feedback.ok && (
              <p className="font-body text-xs font-extrabold mt-1 text-[#166534]">
                You earned +1 star! Tap Random Time for a new challenge.
              </p>
            )}
          </div>
        )}

        {/* Action buttons */}
        <div className="grid grid-cols-1 gap-2.5">
          <button
            type="button"
            onClick={handleCheck}
            className="kid-btn w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#10B981] border-2 border-[#16A34A] text-white font-display font-bold text-lg flex items-center justify-center gap-2 shadow-sm"
          >
            <CheckCircle2 className="w-5 h-5" strokeWidth={2.7} />
            Check Answer
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleRandomTime}
              className="kid-btn py-3 rounded-2xl bg-[#3B82F6] border-2 border-[#2563EB] text-white font-display font-bold text-sm flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Shuffle className="w-4 h-4" />
              Random Time
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="kid-btn py-3 rounded-2xl bg-white border-2 border-[#DCEBFF] text-[#475569] font-display font-bold text-sm flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
