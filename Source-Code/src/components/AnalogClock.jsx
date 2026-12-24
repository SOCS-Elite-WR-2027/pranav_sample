import { useRef, useState } from 'react';
import {
  angleToHour,
  angleToMinute,
  getHourAngle,
  getMinuteAngle,
  normalizeHour12,
  normalizeMinute,
  pointToClockAngle,
} from '../utils/timeLogic.js';

/**
 * Large, crisp, child-friendly SVG Analogue Clock.
 * Supports smooth pointer/touch dragging on both the hour hand and minute hand.
 */
export default function AnalogClock({
  hour = 12,
  minute = 0,
  size = 280,
  interactive = false,
  snapMinuteStep = 5,
  showMinuteLabels = false,
  highlight = 'none', // 'none' | 'numbers' | 'hour' | 'minute' | 'both'
  onChange = null,
  className = '',
}) {
  const svgRef = useRef(null);
  const [dragging, setDragging] = useState(null); // 'hour' | 'minute' | null

  const safeHour = normalizeHour12(hour);
  const safeMinute = normalizeMinute(minute);
  const hourAngle = getHourAngle(safeHour, safeMinute);
  const minuteAngle = getMinuteAngle(safeMinute);

  const cx = 150;
  const cy = 150;
  const faceRadius = 126;

  function getClockAngleFromEvent(e) {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    const x = ((e.clientX - rect.left) / rect.width) * 300;
    const y = ((e.clientY - rect.top) / rect.height) * 300;
    return pointToClockAngle(x, y, cx, cy);
  }

  function updateFromEvent(e, activeHand) {
    if (!interactive || !onChange || !activeHand) return;
    const angle = getClockAngleFromEvent(e);
    if (angle === null) return;

    if (activeHand === 'minute') {
      const nextMin = angleToMinute(angle, snapMinuteStep);
      let nextHour = safeHour;
      // Smoothly roll hour forward/backward when crossing 12 o'clock during continuous drag
      if (safeMinute >= 45 && nextMin <= 15) {
        nextHour = normalizeHour12(safeHour + 1);
      } else if (safeMinute <= 15 && nextMin >= 45) {
        nextHour = normalizeHour12(safeHour - 1);
      }
      if (nextMin !== safeMinute || nextHour !== safeHour) {
        onChange({ hour: nextHour, minute: nextMin });
      }
    } else if (activeHand === 'hour') {
      const nextHour = angleToHour(angle);
      if (nextHour !== safeHour) {
        onChange({ hour: nextHour, minute: safeMinute });
      }
    }
  }

  function handlePointerDownHand(hand) {
    return (e) => {
      if (!interactive) return;
      e.preventDefault();
      e.stopPropagation();
      setDragging(hand);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore if unsupported
      }
      updateFromEvent(e, hand);
    };
  }

  function handlePointerMove(e) {
    if (!dragging) return;
    e.preventDefault();
    updateFromEvent(e, dragging);
  }

  function handlePointerUp(e) {
    if (!dragging) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    setDragging(null);
  }

  // Allow tapping directly anywhere on the clock face to jump nearest minute hand (great for little fingers!)
  function handleFacePointerDown(e) {
    if (!interactive || !onChange || dragging) return;
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 300;
    const y = ((e.clientY - rect.top) / rect.height) * 300;
    const dist = Math.hypot(x - cx, y - cy);
    if (dist < 18 || dist > 136) return;

    const angle = pointToClockAngle(x, y, cx, cy);
    // Decide which hand is closer to the tap angle
    const diffToHour = Math.min(Math.abs(angle - hourAngle), 360 - Math.abs(angle - hourAngle));
    const diffToMinute = Math.min(Math.abs(angle - minuteAngle), 360 - Math.abs(angle - minuteAngle));
    const chosen = dist < 72 && diffToHour < diffToMinute + 15 ? 'hour' : diffToMinute <= diffToHour ? 'minute' : 'hour';
    setDragging(chosen);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    updateFromEvent(e, chosen);
  }

  const numbers = Array.from({ length: 12 }, (_, i) => i + 1);
  const ticks = Array.from({ length: 60 }, (_, i) => i);

  const highlightNumbers = highlight === 'numbers';
  const highlightHour = highlight === 'hour' || highlight === 'both';
  const highlightMinute = highlight === 'minute' || highlight === 'both';

  // Tip coordinates for big touch handles
  const hourTipRad = ((hourAngle - 90) * Math.PI) / 180;
  const hourLen = 68;
  const hx = cx + hourLen * Math.cos(hourTipRad);
  const hy = cy + hourLen * Math.sin(hourTipRad);

  const minTipRad = ((minuteAngle - 90) * Math.PI) / 180;
  const minLen = 96;
  const mx = cx + minLen * Math.cos(minTipRad);
  const my = cy + minLen * Math.sin(minTipRad);

  return (
    <div
      className={`inline-flex items-center justify-center ${interactive ? 'clock-touch-zone' : ''} ${className}`}
      style={{ width: size, maxWidth: '100%', aspectRatio: '1 / 1' }}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 300 300"
        className={`w-full h-full drop-shadow-[0_10px_20px_rgba(74,144,226,0.18)] ${
          interactive ? 'cursor-pointer' : ''
        }`}
        onPointerDown={handleFacePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="img"
        aria-label={`Analogue clock showing ${safeHour}:${String(safeMinute).padStart(2, '0')}`}
      >
        <defs>
          <radialGradient id="clockFaceGrad" cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F5FAFF" />
          </radialGradient>
          <linearGradient id="clockRimGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7CC8FF" />
            <stop offset="50%" stopColor="#A79BFF" />
            <stop offset="100%" stopColor="#FF9EC6" />
          </linearGradient>
        </defs>

        {/* Outer colourful bezel */}
        <circle cx={cx} cy={cy} r="142" fill="url(#clockRimGrad)" />
        <circle cx={cx} cy={cy} r="134" fill="#FFFFFF" />
        {/* Main dial */}
        <circle cx={cx} cy={cy} r={faceRadius} fill="url(#clockFaceGrad)" stroke="#DCEBFF" strokeWidth="3" />

        {/* Subtle pastel ring for minute labels */}
        {showMinuteLabels && (
          <circle cx={cx} cy={cy} r="113" fill="none" stroke="#FBCFE8" strokeWidth="18" opacity="0.28" />
        )}

        {/* 60 minute markings */}
        {ticks.map((i) => {
          const isHourTick = i % 5 === 0;
          const rad = ((i * 6 - 90) * Math.PI) / 180;
          const rOuter = 122;
          const rInner = isHourTick ? 110 : 116;
          return (
            <line
              key={i}
              x1={cx + rInner * Math.cos(rad)}
              y1={cy + rInner * Math.sin(rad)}
              x2={cx + rOuter * Math.cos(rad)}
              y2={cy + rOuter * Math.sin(rad)}
              stroke={isHourTick ? (highlightMinute ? '#EC4899' : '#5B8DEF') : '#94A3B8'}
              strokeWidth={isHourTick ? 3.5 : 1.7}
              strokeLinecap="round"
            />
          );
        })}

        {/* 5-minute outer labels (optional) */}
        {showMinuteLabels &&
          numbers.map((n) => {
            const minVal = (n * 5) % 60;
            const label = minVal === 0 ? '00' : String(minVal).padStart(2, '0');
            const rad = ((n * 30 - 90) * Math.PI) / 180;
            const r = 136;
            const x = cx + r * Math.cos(rad);
            const y = cy + r * Math.sin(rad);
            return (
              <g key={`m-${n}`}>
                <circle cx={x} cy={y} r="10.5" fill="#FFF1F7" stroke="#F9A8D4" strokeWidth="1.5" />
                <text
                  x={x}
                  y={y + 3.5}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="800"
                  fill="#BE185D"
                  className="font-display"
                >
                  {label}
                </text>
              </g>
            );
          })}

        {/* Clock numbers 1 to 12 */}
        {numbers.map((n) => {
          const rad = ((n * 30 - 90) * Math.PI) / 180;
          const r = 92;
          const x = cx + r * Math.cos(rad);
          const y = cy + r * Math.sin(rad);
          const isCardinal = n === 12 || n === 3 || n === 6 || n === 9;
          return (
            <g key={n}>
              {(highlightNumbers || isCardinal) && (
                <circle
                  cx={x}
                  cy={y}
                  r={highlightNumbers ? 16 : 14}
                  fill={highlightNumbers ? '#FEF08A' : '#EAF4FF'}
                  opacity={highlightNumbers ? 0.95 : 0.7}
                />
              )}
              <text
                x={x}
                y={y + 7}
                textAnchor="middle"
                fontSize={isCardinal ? 23 : 20}
                fontWeight="700"
                fill={highlightNumbers ? '#92400E' : isCardinal ? '#233252' : '#3B4F78'}
                className="font-display"
              >
                {n}
              </text>
            </g>
          );
        })}

        {/* Short HOUR hand */}
        <g
          className={interactive ? 'cursor-grab active:cursor-grabbing' : ''}
          onPointerDown={handlePointerDownHand('hour')}
        >
          {highlightHour && (
            <line
              x1={cx}
              y1={cy}
              x2={hx}
              y2={hy}
              stroke="#93C5FD"
              strokeWidth="22"
              strokeLinecap="round"
              opacity="0.55"
            />
          )}
          <line
            x1={cx}
            y1={cy}
            x2={hx}
            y2={hy}
            stroke="#3B82F6"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {interactive && (
            <circle
              cx={hx}
              cy={hy}
              r={dragging === 'hour' ? 17 : 14}
              fill="#DBEAFE"
              stroke="#2563EB"
              strokeWidth="3.5"
              opacity="0.95"
            />
          )}
          {/* Generous invisible hit area for small hands */}
          {interactive && (
            <line
              x1={cx}
              y1={cy}
              x2={hx}
              y2={hy}
              stroke="transparent"
              strokeWidth="36"
              strokeLinecap="round"
            />
          )}
        </g>

        {/* Long MINUTE hand */}
        <g
          className={interactive ? 'cursor-grab active:cursor-grabbing' : ''}
          onPointerDown={handlePointerDownHand('minute')}
        >
          {highlightMinute && (
            <line
              x1={cx}
              y1={cy}
              x2={mx}
              y2={my}
              stroke="#F9A8D4"
              strokeWidth="18"
              strokeLinecap="round"
              opacity="0.55"
            />
          )}
          <line
            x1={cx}
            y1={cy}
            x2={mx}
            y2={my}
            stroke="#EC4899"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {interactive && (
            <circle
              cx={mx}
              cy={my}
              r={dragging === 'minute' ? 16 : 13}
              fill="#FCE7F3"
              stroke="#DB2777"
              strokeWidth="3.5"
              opacity="0.95"
            />
          )}
          {interactive && (
            <line
              x1={cx}
              y1={cy}
              x2={mx}
              y2={my}
              stroke="transparent"
              strokeWidth="34"
              strokeLinecap="round"
            />
          )}
        </g>

        {/* Center cap */}
        <circle cx={cx} cy={cy} r="11" fill="#FFD966" stroke="#2B3A67" strokeWidth="4" />
        <circle cx={cx} cy={cy} r="4" fill="#FFFFFF" />
      </svg>
    </div>
  );
}
