import { ArrowLeft, Star, Volume2, VolumeX } from 'lucide-react';

export default function PageHeader({
  title,
  subtitle,
  stars = 0,
  onBack,
  soundEnabled = true,
  onToggleSound,
  accentClass = 'bg-white/90',
}) {
  return (
    <header className={`sticky top-0 z-30 ${accentClass} backdrop-blur-md border-b-2 border-[#E3EEFF] pt-safe`}>
      <div className="max-w-lg mx-auto px-4 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="kid-btn shrink-0 w-10 h-10 rounded-2xl bg-[#EAF4FF] border-2 border-[#C5E1FF] text-[#2563EB] flex items-center justify-center"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5" strokeWidth={2.8} />
            </button>
          )}
          <div className="min-w-0">
            <h1 className="font-display text-lg font-bold text-[#233252] leading-tight truncate">{title}</h1>
            {subtitle && (
              <p className="text-xs font-semibold text-[#64748B] truncate">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {onToggleSound && (
            <button
              type="button"
              onClick={onToggleSound}
              className="kid-btn w-9 h-9 rounded-2xl bg-[#F1F5F9] border-2 border-[#E2E8F0] text-[#475569] flex items-center justify-center"
              aria-label={soundEnabled ? 'Mute sounds' : 'Turn sounds on'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          )}
          <div
            className="flex items-center gap-1 bg-[#FFF6CC] border-2 border-[#FFD966] px-2.5 py-1 rounded-full"
            aria-label={`${stars} stars earned`}
          >
            <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
            <span className="font-display font-bold text-sm text-[#92400E]">{stars}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
