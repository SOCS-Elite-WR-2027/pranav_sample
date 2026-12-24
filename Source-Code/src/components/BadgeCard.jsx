import { Sprout, Compass, Trophy, Crown, Lock } from 'lucide-react';

const ICON_MAP = {
  Sprout,
  Compass,
  Trophy,
  Crown,
};

export default function BadgeCard({ badge, unlocked, progressText }) {
  const Icon = ICON_MAP[badge.icon] || Trophy;

  return (
    <div
      className={`rounded-3xl p-3.5 border-2 transition-all ${
        unlocked
          ? `bg-gradient-to-br ${badge.gradient} border-white/80 kid-card-sm`
          : 'bg-white/80 border-[#E2E8F0] opacity-80'
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center ${
            unlocked ? 'bg-white/85 shadow-sm' : 'bg-[#F1F5F9]'
          }`}
        >
          {unlocked ? (
            <Icon className={`w-6 h-6 ${badge.textColor}`} strokeWidth={2.4} />
          ) : (
            <Lock className="w-5 h-5 text-[#94A3B8]" />
          )}
        </div>
        <div className="min-w-0">
          <p className={`font-display font-bold text-sm leading-tight ${unlocked ? badge.textColor : 'text-[#475569]'}`}>
            {badge.title}
          </p>
          <p className={`text-[11px] font-semibold mt-0.5 leading-snug ${unlocked ? 'text-[#233252]/85' : 'text-[#64748B]'}`}>
            {badge.description}
          </p>
          <span
            className={`inline-block mt-1.5 text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
              unlocked ? 'bg-white/75 text-[#233252]' : 'bg-[#E2E8F0] text-[#475569]'
            }`}
          >
            {progressText}
          </span>
        </div>
      </div>
    </div>
  );
}
