/**
 * Cute animated SVG clock character ("Ticky") for ClockWise Kids.
 * Moods: 'happy' | 'excited' | 'thinking' | 'encourage'
 */
export default function ClockMascot({ size = 120, mood = 'happy', className = '' }) {
  const isExcited = mood === 'excited';
  const isThinking = mood === 'thinking';
  const isEncourage = mood === 'encourage';

  return (
    <div
      className={`inline-flex items-center justify-center ${
        isExcited ? 'animate-cheer' : 'animate-float-slow'
      } ${className}`}
      style={{ width: size, height: size }}
      aria-label="ClockWise Kids friendly clock mascot"
      role="img"
    >
      <svg viewBox="0 0 180 180" className="w-full h-full drop-shadow-md">
        {/* Sparkles */}
        <g className={isExcited ? 'animate-gentle-pulse' : ''}>
          <path
            d="M24 58 L27 65 L34 68 L27 71 L24 78 L21 71 L14 68 L21 65 Z"
            fill="#FFD966"
          />
          <path
            d="M156 44 L158.5 50 L164.5 52.5 L158.5 55 L156 61 L153.5 55 L147.5 52.5 L153.5 50 Z"
            fill="#FF8AB8"
          />
          <circle cx="152" cy="116" r="4.5" fill="#7DE2B8" />
          <circle cx="28" cy="126" r="4" fill="#A5B4FC" />
        </g>

        {/* Little feet */}
        <rect x="52" y="148" width="22" height="14" rx="7" fill="#FF8AB8" stroke="#2B3A67" strokeWidth="4" />
        <rect x="106" y="148" width="22" height="14" rx="7" fill="#FF8AB8" stroke="#2B3A67" strokeWidth="4" />

        {/* Twin alarm bells */}
        <g className="animate-bell-swing">
          <circle cx="48" cy="40" r="20" fill="#FFD966" stroke="#2B3A67" strokeWidth="5" />
          <circle cx="43" cy="34" r="5" fill="#FFF7CC" opacity="0.9" />
          <circle cx="132" cy="40" r="20" fill="#FFD966" stroke="#2B3A67" strokeWidth="5" />
          <circle cx="127" cy="34" r="5" fill="#FFF7CC" opacity="0.9" />
          <path d="M78 24 H102" stroke="#2B3A67" strokeWidth="5" strokeLinecap="round" />
          <line x1="90" y1="24" x2="90" y2="34" stroke="#2B3A67" strokeWidth="5" />
        </g>

        {/* Outer ring */}
        <circle cx="90" cy="94" r="62" fill="#8FD3FF" stroke="#2B3A67" strokeWidth="6" />
        {/* Inner face */}
        <circle cx="90" cy="94" r="50" fill="#FFFFFF" stroke="#E0F2FE" strokeWidth="4" />

        {/* Top/bottom/left/right ticks */}
        <circle cx="90" cy="52" r="3" fill="#94A3B8" />
        <circle cx="132" cy="94" r="3" fill="#94A3B8" />
        <circle cx="90" cy="136" r="3" fill="#94A3B8" />
        <circle cx="48" cy="94" r="3" fill="#94A3B8" />

        {/* Clock hands as cute eyebrows/hat hair */}
        <line
          x1="90"
          y1="94"
          x2="66"
          y2="74"
          stroke="#5B8DEF"
          strokeWidth="6.5"
          strokeLinecap="round"
          opacity="0.32"
        />
        <line
          x1="90"
          y1="94"
          x2="122"
          y2="72"
          stroke="#FF76A8"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.32"
        />

        {/* Rosy cheeks */}
        <ellipse cx="61" cy="105" rx="9" ry="5.5" fill="#FFC2D8" opacity="0.9" />
        <ellipse cx="119" cy="105" rx="9" ry="5.5" fill="#FFC2D8" opacity="0.9" />

        {/* Eyes */}
        {isExcited ? (
          <>
            <path d="M62 88 Q70 78 78 88" fill="none" stroke="#2B3A67" strokeWidth="5" strokeLinecap="round" />
            <path d="M102 88 Q110 78 118 88" fill="none" stroke="#2B3A67" strokeWidth="5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="70" cy="88" rx="7.5" ry={isThinking ? 6 : 9} fill="#2B3A67" />
            <circle cx="67.5" cy="84.5" r="3" fill="#FFFFFF" />
            <ellipse cx="110" cy="88" rx="7.5" ry={isThinking ? 6 : 9} fill="#2B3A67" />
            <circle cx="107.5" cy="84.5" r="3" fill="#FFFFFF" />
          </>
        )}

        {/* Mouth */}
        {isExcited && (
          <path
            d="M72 106 Q90 130 108 106 Z"
            fill="#FF76A8"
            stroke="#2B3A67"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        )}
        {isThinking && (
          <path d="M80 112 Q90 107 100 112" fill="none" stroke="#2B3A67" strokeWidth="4.5" strokeLinecap="round" />
        )}
        {isEncourage && (
          <path d="M74 109 Q90 123 106 109" fill="none" stroke="#2B3A67" strokeWidth="4.5" strokeLinecap="round" />
        )}
        {!isExcited && !isThinking && !isEncourage && (
          <path d="M74 106 Q90 124 106 106" fill="none" stroke="#2B3A67" strokeWidth="4.5" strokeLinecap="round" />
        )}

        {/* Cute waving side arms */}
        <path
          d="M28 96 Q14 86 18 74"
          fill="none"
          stroke="#2B3A67"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="18" cy="73" r="6" fill="#FFFFFF" stroke="#2B3A67" strokeWidth="4" />
        <path
          d="M152 96 Q166 86 162 74"
          fill="none"
          stroke="#2B3A67"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="162" cy="73" r="6" fill="#FFFFFF" stroke="#2B3A67" strokeWidth="4" />
      </svg>
    </div>
  );
}
