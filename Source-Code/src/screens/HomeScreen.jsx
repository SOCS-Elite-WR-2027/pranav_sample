import {
  BookOpen,
  Clock,
  CalendarHeart,
  Trophy,
  BarChart3,
  Star,
  Sparkles,
  ChevronRight,
  Volume2,
  VolumeX,
} from 'lucide-react';
import ClockMascot from '../components/ClockMascot.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { LESSONS } from '../constants/lessons.js';
import { computeOverallPercent } from '../utils/storage.js';

const ACTIVITY_CARDS = [
  {
    id: 'learn',
    title: 'Learn the Clock',
    desc: 'Numbers, hands, full hours, half-hours & minutes',
    icon: BookOpen,
    bg: 'bg-[#FFF5CC]',
    border: 'border-[#FFD966]',
    iconBg: 'bg-[#FDE68A]',
    iconColor: 'text-[#B45309]',
    btnBg: 'bg-[#F59E0B] hover:bg-[#D97706]',
  },
  {
    id: 'practice',
    title: 'Practice Time',
    desc: 'Move the clock hands with your finger!',
    icon: Clock,
    bg: 'bg-[#DCEEFF]',
    border: 'border-[#93C5FD]',
    iconBg: 'bg-[#BFDBFE]',
    iconColor: 'text-[#1D4ED8]',
    btnBg: 'bg-[#3B82F6] hover:bg-[#2563EB]',
  },
  {
    id: 'routine',
    title: 'Daily Routine',
    desc: 'Match morning, school, play & bedtime!',
    icon: CalendarHeart,
    bg: 'bg-[#DCFCE7]',
    border: 'border-[#86EFAC]',
    iconBg: 'bg-[#BBF7D0]',
    iconColor: 'text-[#15803D]',
    btnBg: 'bg-[#22C55E] hover:bg-[#16A34A]',
  },
  {
    id: 'challenge',
    title: 'Time Challenge',
    desc: 'Easy, Medium & Hard quizzes with stars!',
    icon: Trophy,
    bg: 'bg-[#F3E8FF]',
    border: 'border-[#D8B4FE]',
    iconBg: 'bg-[#E9D5FF]',
    iconColor: 'text-[#7E22CE]',
    btnBg: 'bg-[#8B5CF6] hover:bg-[#7C3AED]',
  },
  {
    id: 'parent',
    title: 'My Progress',
    desc: 'Stars, badges & Parent Dashboard',
    icon: BarChart3,
    bg: 'bg-[#FFE4F0]',
    border: 'border-[#F9A8D4]',
    iconBg: 'bg-[#FBCFE8]',
    iconColor: 'text-[#BE185D]',
    btnBg: 'bg-[#EC4899] hover:bg-[#DB2777]',
  },
];

export default function HomeScreen({ progress, onNavigate, onToggleSound }) {
  const overall = computeOverallPercent(progress, LESSONS.length);
  const encouragingMsg =
    progress.stars >= 20
      ? "You're a Time Master!"
      : progress.stars >= 10
        ? 'Great Job!'
        : progress.stars >= 1
          ? 'Keep Learning!'
          : 'Amazing!';

  return (
    <div className="min-h-screen pb-28 pt-safe px-4">
      <div className="max-w-lg mx-auto pt-3 space-y-5 animate-pop-in">
        {/* Top brand bar */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#60A5FA] via-[#A78BFA] to-[#F472B6] p-0.5 shadow-md">
              <div className="w-full h-full rounded-[14px] bg-white flex items-center justify-center">
                <Clock className="w-6 h-6 text-[#3B82F6]" strokeWidth={2.7} />
              </div>
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-[#233252] leading-none">
                ClockWise <span className="text-[#EC4899]">Kids</span>
              </h1>
              <p className="text-[11px] font-bold text-[#64748B] mt-0.5">Fun Time Learning App</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleSound}
              className="kid-btn w-10 h-10 rounded-2xl bg-white border-2 border-[#DCEBFF] text-[#475569] flex items-center justify-center shadow-sm"
              aria-label={progress.soundEnabled ? 'Mute sounds' : 'Turn sounds on'}
            >
              {progress.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('parent')}
              className="kid-btn flex items-center gap-1.5 bg-[#FFF6CC] border-2 border-[#FFD966] px-3 py-1.5 rounded-full shadow-sm"
              aria-label="View stars and progress"
            >
              <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
              <span className="font-display font-bold text-sm text-[#92400E]">{progress.stars}</span>
            </button>
          </div>
        </div>

        {/* Welcome Hero Card */}
        <section className="kid-card rounded-[32px] bg-gradient-to-br from-[#8FD3FF] via-[#C4B5FD] to-[#FFC2E2] p-5 border-2 border-white/80 relative overflow-hidden">
          <div className="flex items-center justify-between gap-2 relative z-10">
            <div className="flex-1 min-w-0">
              <span className="inline-flex items-center gap-1 bg-white/80 text-[#5B21B6] text-[11px] font-extrabold px-2.5 py-1 rounded-full mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                {encouragingMsg}
              </span>
              <h2 className="font-display text-2xl sm:text-[26px] font-bold text-[#1E2B4D] leading-tight">
                Hello, Little Time Explorer!
              </h2>
              <p className="text-sm font-bold text-[#2B3A67]/85 mt-1.5">
                Let's learn to tell time!
              </p>

              <div className="mt-3.5 bg-white/75 rounded-2xl p-2.5 max-w-[210px]">
                <div className="flex justify-between text-[11px] font-extrabold text-[#233252] mb-1">
                  <span>Learning Journey</span>
                  <span>{overall}%</span>
                </div>
                <ProgressBar value={overall} max={100} colorClass="from-[#3B82F6] to-[#EC4899]" heightClass="h-2.5" />
              </div>
            </div>

            <div className="shrink-0 -mr-1">
              <ClockMascot size={118} mood={progress.stars >= 5 ? 'excited' : 'happy'} />
            </div>
          </div>
        </section>

        {/* Five main activity cards */}
        <section aria-label="Learning activities" className="space-y-3.5">
          {ACTIVITY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                onClick={() => onNavigate(card.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate(card.id);
                  }
                }}
                className={`kid-card-sm rounded-[28px] ${card.bg} border-2 ${card.border} p-4 flex items-center gap-3.5 cursor-pointer transition-transform active:scale-[0.985]`}
              >
                <div
                  className={`w-14 h-14 shrink-0 rounded-2xl ${card.iconBg} border-2 border-white/80 flex items-center justify-center shadow-sm`}
                >
                  <Icon className={`w-7 h-7 ${card.iconColor}`} strokeWidth={2.5} />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-lg font-bold text-[#233252] leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-xs font-bold text-[#475569] mt-0.5 leading-snug">
                    {card.desc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate(card.id);
                  }}
                  className={`kid-btn shrink-0 ${card.btnBg} text-white font-display font-bold text-sm px-3.5 py-2.5 rounded-2xl flex items-center gap-1 shadow-sm`}
                >
                  Start
                  <ChevronRight className="w-4 h-4" strokeWidth={3} />
                </button>
              </div>
            );
          })}
        </section>

        {/* Footer note */}
        <p className="text-center text-[11px] font-bold text-[#64748B] pt-1">
          Works 100% offline · Progress saved automatically
        </p>
      </div>
    </div>
  );
}
