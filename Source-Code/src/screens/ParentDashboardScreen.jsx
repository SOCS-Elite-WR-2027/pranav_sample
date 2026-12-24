import { useState } from 'react';
import {
  Star,
  BookOpen,
  CheckCircle2,
  XCircle,
  Trophy,
  Trash2,
  Activity,
  ShieldCheck,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import BadgeCard from '../components/BadgeCard.jsx';
import { BADGES } from '../constants/badges.js';
import { LESSONS } from '../constants/lessons.js';
import { computeOverallPercent, formatRelativeDate } from '../utils/storage.js';

const TOPIC_META = [
  { key: 'clockBasics', label: 'Clock Basics', color: 'from-[#60A5FA] to-[#3B82F6]', barHex: '#3B82F6' },
  { key: 'fullHours', label: 'Full Hours', color: 'from-[#FBBF24] to-[#F59E0B]', barHex: '#F59E0B' },
  { key: 'halfHours', label: 'Half-Hours', color: 'from-[#F472B6] to-[#EC4899]', barHex: '#EC4899' },
  { key: 'minutes', label: 'Minutes', color: 'from-[#34D399] to-[#10B981]', barHex: '#10B981' },
  { key: 'dailyRoutine', label: 'Daily Routine', color: 'from-[#4ADE80] to-[#22C55E]', barHex: '#22C55E' },
  { key: 'elapsedTime', label: 'Elapsed Time', color: 'from-[#A78BFA] to-[#7C3AED]', barHex: '#7C3AED' },
];

export default function ParentDashboardScreen({
  progress,
  onBack,
  onToggleSound,
  onResetProgress,
}) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const overall = computeOverallPercent(progress, LESSONS.length);
  const completedLevelsCount =
    progress.completedChallengeLevels.length + progress.completedRoutineLevels.length;
  const accuracy =
    progress.totalQuestionsAttempted > 0
      ? Math.round((progress.correctAnswers / progress.totalQuestionsAttempted) * 100)
      : 0;

  return (
    <div className="min-h-screen pb-28">
      <PageHeader
        title="Parent Dashboard"
        subtitle="Learning progress & rewards"
        stars={progress.stars}
        onBack={onBack}
        soundEnabled={progress.soundEnabled}
        onToggleSound={onToggleSound}
      />

      <main className="max-w-lg mx-auto px-4 pt-4 space-y-4 animate-pop-in">
        {/* Overall progress summary */}
        <section className="kid-card rounded-[32px] bg-gradient-to-br from-[#DCEEFF] via-[#F3E8FF] to-[#FFE4F0] border-2 border-white p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#4338CA] bg-white/80 px-2.5 py-0.5 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                Saved Offline
              </span>
              <h2 className="font-display text-2xl font-bold text-[#1E2B4D] mt-1">
                Overall Progress: {overall}%
              </h2>
            </div>
            <div className="w-16 h-16 rounded-full bg-white/90 border-4 border-[#A78BFA] flex flex-col items-center justify-center shrink-0">
              <span className="font-display text-lg font-bold text-[#5B21B6] leading-none">
                {overall}%
              </span>
            </div>
          </div>

          <ProgressBar
            value={overall}
            max={100}
            colorClass="from-[#3B82F6] via-[#A78BFA] to-[#EC4899]"
            heightClass="h-4"
          />
          <p className="text-xs font-bold text-[#475569]">
            Accuracy across attempts: <span className="text-[#1E2B4D]">{accuracy}%</span> ·
            Completed levels: <span className="text-[#1E2B4D]">{completedLevelsCount}/5</span>
          </p>
        </section>

        {/* Stat tiles */}
        <section className="grid grid-cols-2 gap-3">
          <div className="kid-card-sm rounded-3xl bg-[#FFF5CC] border-2 border-[#FFD966] p-3.5">
            <div className="flex items-center justify-between">
              <Star className="w-6 h-6 fill-[#F59E0B] text-[#F59E0B]" />
              <span className="font-display text-2xl font-bold text-[#92400E]">{progress.stars}</span>
            </div>
            <p className="text-xs font-extrabold text-[#92400E]/85 mt-1">Total Stars Earned</p>
          </div>

          <div className="kid-card-sm rounded-3xl bg-[#DCEEFF] border-2 border-[#93C5FD] p-3.5">
            <div className="flex items-center justify-between">
              <BookOpen className="w-6 h-6 text-[#2563EB]" />
              <span className="font-display text-2xl font-bold text-[#1E3A8A]">
                {progress.completedLessons.length}/{LESSONS.length}
              </span>
            </div>
            <p className="text-xs font-extrabold text-[#1E3A8A]/85 mt-1">Lessons Completed</p>
          </div>

          <div className="kid-card-sm rounded-3xl bg-[#DCFCE7] border-2 border-[#86EFAC] p-3.5">
            <div className="flex items-center justify-between">
              <CheckCircle2 className="w-6 h-6 text-[#16A34A]" />
              <span className="font-display text-2xl font-bold text-[#14532D]">
                {progress.correctAnswers}
              </span>
            </div>
            <p className="text-xs font-extrabold text-[#14532D]/85 mt-1">Correct Answers</p>
          </div>

          <div className="kid-card-sm rounded-3xl bg-[#FFE4F0] border-2 border-[#F9A8D4] p-3.5">
            <div className="flex items-center justify-between">
              <XCircle className="w-6 h-6 text-[#DB2777]" />
              <span className="font-display text-2xl font-bold text-[#831843]">
                {progress.incorrectAnswers}
              </span>
            </div>
            <p className="text-xs font-extrabold text-[#831843]/85 mt-1">Incorrect Answers</p>
          </div>
        </section>

        {/* Questions attempted + completed levels summary */}
        <section className="kid-card-sm rounded-3xl bg-white border-2 border-[#DCEBFF] p-4 flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold text-[#64748B]">Questions Attempted</p>
            <p className="font-display text-xl font-bold text-[#233252]">
              {progress.totalQuestionsAttempted}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs font-extrabold text-[#64748B]">Practice Clocks</p>
            <p className="font-display text-xl font-bold text-[#3B82F6]">{progress.practiceSolved}</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-extrabold text-[#64748B]">Levels Done</p>
            <p className="font-display text-xl font-bold text-[#8B5CF6]">
              {completedLevelsCount}/5
            </p>
          </div>
        </section>

        {/* Simple SVG Performance Bar Chart by Topic */}
        <section className="kid-card rounded-[28px] bg-white border-2 border-[#DCEBFF] p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#F59E0B]" />
            <h3 className="font-display text-base font-bold text-[#233252]">
              Performance by Topic
            </h3>
          </div>

          {/* Mini vertical chart */}
          <div className="bg-[#F8FAFC] rounded-2xl p-3 border border-[#E2E8F0]">
            <svg viewBox="0 0 300 105" className="w-full h-24" role="img" aria-label="Accuracy chart by topic">
              {TOPIC_META.map((t, i) => {
                const stats = progress.topicStats?.[t.key] || { attempted: 0, correct: 0 };
                const pct = stats.attempted > 0 ? Math.round((stats.correct / stats.attempted) * 100) : 0;
                const barH = Math.max(4, (pct / 100) * 66);
                const x = 14 + i * 48;
                return (
                  <g key={t.key}>
                    <rect x={x} y={14} width={28} height={66} rx={7} fill="#E2E8F0" />
                    <rect x={x} y={80 - barH} width={28} height={barH} rx={7} fill={t.barHex} />
                    <text
                      x={x + 14}
                      y={10}
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="800"
                      fill="#475569"
                    >
                      {pct}%
                    </text>
                    <text
                      x={x + 14}
                      y={96}
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight="700"
                      fill="#64748B"
                    >
                      {t.label.split(' ')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Detailed topic progress bars */}
          <div className="space-y-2.5">
            {TOPIC_META.map((t) => {
              const stats = progress.topicStats?.[t.key] || { attempted: 0, correct: 0 };
              const pct = stats.attempted > 0 ? Math.round((stats.correct / stats.attempted) * 100) : 0;
              return (
                <div key={t.key} className="space-y-1">
                  <div className="flex justify-between text-xs font-extrabold">
                    <span className="text-[#334155]">{t.label}</span>
                    <span className="text-[#64748B]">
                      {stats.correct}/{stats.attempted} ({pct}%)
                    </span>
                  </div>
                  <ProgressBar value={pct} max={100} colorClass={t.color} heightClass="h-2.5" />
                </div>
              );
            })}
          </div>
        </section>

        {/* Achievement Badges */}
        <section className="space-y-2.5">
          <h3 className="font-display text-base font-bold text-[#233252] px-1">
            Achievement Badges ({progress.unlockedBadges.length}/{BADGES.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {BADGES.map((badge) => (
              <BadgeCard
                key={badge.id}
                badge={badge}
                unlocked={progress.unlockedBadges.includes(badge.id)}
                progressText={badge.progressText(progress)}
              />
            ))}
          </div>
        </section>

        {/* Recent Learning Activities */}
        <section className="kid-card rounded-[28px] bg-white border-2 border-[#DCEBFF] p-4 space-y-2.5">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#3B82F6]" />
            <h3 className="font-display text-base font-bold text-[#233252]">
              Recent Learning Activities
            </h3>
          </div>

          {progress.recentActivities.length === 0 ? (
            <p className="text-xs font-bold text-[#64748B] bg-[#F8FAFC] rounded-2xl p-3 text-center">
              Start a lesson, practice clock, or quiz to see activity here!
            </p>
          ) : (
            <ul className="divide-y divide-[#EEF2FF]">
              {progress.recentActivities.slice(0, 8).map((act) => (
                <li key={act.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#233252] truncate">{act.title}</p>
                    <p className="text-[11px] font-bold text-[#64748B] truncate">{act.detail}</p>
                  </div>
                  <div className="text-right shrink-0">
                    {act.stars > 0 && (
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-extrabold text-[#92400E] bg-[#FFF6CC] px-2 py-0.5 rounded-full">
                        +{act.stars} ★
                      </span>
                    )}
                    <p className="text-[10px] font-bold text-[#94A3B8] mt-0.5">
                      {formatRelativeDate(act.timestamp)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Reset Progress button */}
        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="kid-btn w-full py-3 rounded-2xl bg-[#FFF1F2] border-2 border-[#FECDD3] text-[#BE123C] font-display font-bold text-sm flex items-center justify-center gap-2"
        >
          <Trash2 className="w-4 h-4" />
          Reset Progress
        </button>
      </main>

      {/* Confirmation dialog */}
      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#1E293B]/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="kid-card bg-white rounded-[32px] border-2 border-[#FECDD3] p-5 max-w-xs w-full text-center space-y-3 animate-pop-in">
            <h3 id="reset-dialog-title" className="font-display text-xl font-bold text-[#233252]">
              Reset All Progress?
            </h3>
            <p className="text-xs font-bold text-[#64748B] leading-relaxed">
              This will clear all stars, badges, completed lessons, and quiz scores on this device.
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="kid-btn py-2.5 rounded-2xl bg-[#F1F5F9] border-2 border-[#CBD5E1] font-display font-bold text-sm text-[#334155]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmOpen(false);
                }}
                className="kid-btn py-2.5 rounded-2xl bg-[#E11D48] border-2 border-[#BE123C] font-display font-bold text-sm text-white"
              >
                Yes, Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
