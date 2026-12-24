/**
 * Pure time & analogue clock calculation utilities for ClockWise Kids.
 * Kept framework-free so they can be unit-tested directly with Node.
 */

export function pad2(n) {
  return String(Math.floor(n)).padStart(2, '0');
}

/** Normalize any integer hour to 1..12 */
export function normalizeHour12(hour) {
  const h = ((Math.round(hour) % 12) + 12) % 12;
  return h === 0 ? 12 : h;
}

/** Normalize any integer minute to 0..59 */
export function normalizeMinute(minute) {
  return ((Math.round(minute) % 60) + 60) % 60;
}

/** Format 12-hour digital time string, e.g. "4:30" or "7:00 AM" */
export function formatTime12(hour, minute, period = '') {
  const h = normalizeHour12(hour);
  const m = normalizeMinute(minute);
  return period ? `${h}:${pad2(m)} ${period}` : `${h}:${pad2(m)}`;
}

/**
 * Exact angle (degrees clockwise from 12 o'clock) for the hour hand.
 * Smoothly moves between hour markers according to the minute value.
 */
export function getHourAngle(hour, minute = 0) {
  const h = normalizeHour12(hour) % 12;
  const m = normalizeMinute(minute);
  return h * 30 + m * 0.5;
}

/** Exact angle (degrees clockwise from 12 o'clock) for the minute hand. */
export function getMinuteAngle(minute) {
  const m = normalizeMinute(minute);
  return m * 6;
}

/** Convert pointer coordinates around center (cx, cy) to angle 0..360 (0 = 12 o'clock, clockwise). */
export function pointToClockAngle(x, y, cx, cy) {
  const dx = x - cx;
  const dy = y - cy;
  let deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
  if (deg < 0) deg += 360;
  return deg % 360;
}

/** Snap angle (0..360) to nearest hour (1..12). */
export function angleToHour(angleDeg) {
  const normalized = ((angleDeg % 360) + 360) % 360;
  const raw = Math.round(normalized / 30) % 12;
  return raw === 0 ? 12 : raw;
}

/** Snap angle (0..360) to nearest minute (0..59), optionally snapped to a step (e.g. 5). */
export function angleToMinute(angleDeg, step = 1) {
  const normalized = ((angleDeg % 360) + 360) % 360;
  const raw = Math.round(normalized / (6 * step)) * step;
  return ((raw % 60) + 60) % 60;
}

/** Convert (hour12, minute) into total minutes on a 12-hour dial (0..719). */
export function toDialMinutes(hour, minute) {
  const h = normalizeHour12(hour) % 12;
  const m = normalizeMinute(minute);
  return h * 60 + m;
}

/** Check if two 12-hour times match (within optional minute tolerance). */
export function timesMatch(h1, m1, h2, m2, toleranceMinutes = 0) {
  const a = toDialMinutes(h1, m1);
  const b = toDialMinutes(h2, m2);
  const diff = Math.abs(a - b);
  const circularDiff = Math.min(diff, 720 - diff);
  return circularDiff <= toleranceMinutes;
}

/** Compute next full hour after the given hour (1..12). */
export function nextHour12(hour) {
  return normalizeHour12(normalizeHour12(hour) + 1);
}

/** Add minutes to a 12-hour time and return { hour, minute }. */
export function addMinutes12(hour, minute, delta) {
  const total = (((toDialMinutes(hour, minute) + delta) % 720) + 720) % 720;
  const h = Math.floor(total / 60);
  const m = total % 60;
  return {
    hour: h === 0 ? 12 : h,
    minute: m,
  };
}

/** Compute forward elapsed minutes from (h1, m1) to (h2, m2) on a 12-hour clock. */
export function elapsedMinutes12(h1, m1, h2, m2) {
  const a = toDialMinutes(h1, m1);
  const b = toDialMinutes(h2, m2);
  return ((b - a) + 720) % 720;
}

/** Human-friendly duration label, e.g. "1 hour", "30 minutes", "1 hour 30 minutes". */
export function formatDuration(totalMinutes) {
  const mins = Math.max(0, Math.round(totalMinutes));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m} ${m === 1 ? 'minute' : 'minutes'}`;
  if (m === 0) return `${h} ${h === 1 ? 'hour' : 'hours'}`;
  return `${h} ${h === 1 ? 'hour' : 'hours'} ${m} ${m === 1 ? 'minute' : 'minutes'}`;
}
