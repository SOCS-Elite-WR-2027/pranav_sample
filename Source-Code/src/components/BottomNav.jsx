import { Home, BookOpen, Clock, CalendarHeart, Trophy, BarChart3 } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home, activeBg: 'bg-[#DCEEFF]', activeText: 'text-[#2563EB]' },
  { id: 'learn', label: 'Learn', icon: BookOpen, activeBg: 'bg-[#FEF3C7]', activeText: 'text-[#D97706]' },
  { id: 'practice', label: 'Practice', icon: Clock, activeBg: 'bg-[#FCE7F3]', activeText: 'text-[#DB2777]' },
  { id: 'routine', label: 'Routine', icon: CalendarHeart, activeBg: 'bg-[#DCFCE7]', activeText: 'text-[#16A34A]' },
  { id: 'challenge', label: 'Quiz', icon: Trophy, activeBg: 'bg-[#F3E8FF]', activeText: 'text-[#7C3AED]' },
  { id: 'parent', label: 'Progress', icon: BarChart3, activeBg: 'bg-[#E0E7FF]', activeText: 'text-[#4338CA]' },
];

export default function BottomNav({ activeScreen, onNavigate }) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t-2 border-[#E3EEFF] pb-safe"
      aria-label="Primary navigation"
    >
      <div className="max-w-lg mx-auto grid grid-cols-6 gap-1 px-2 pt-2">
        {NAV_ITEMS.map(({ id, label, icon: Icon, activeBg, activeText }) => {
          const isActive = activeScreen === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className={`kid-btn flex flex-col items-center justify-center rounded-2xl py-1.5 px-1 transition-all ${
                isActive ? `${activeBg} ${activeText} font-extrabold` : 'text-[#64748B] hover:bg-[#F1F5F9]'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.6 : 2} />
              <span className="text-[10px] leading-tight mt-0.5 tracking-tight">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
