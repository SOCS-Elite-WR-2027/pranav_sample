import assert from 'node:assert/strict';
import {
  addMinutes12,
  angleToHour,
  angleToMinute,
  elapsedMinutes12,
  formatDuration,
  formatTime12,
  getHourAngle,
  getMinuteAngle,
  nextHour12,
  pointToClockAngle,
  timesMatch,
} from '../src/utils/timeLogic.js';
import { generateChallengeQuestions } from '../src/constants/challenges.js';
import { ROUTINE_LEVELS } from '../src/constants/routines.js';
import { LESSONS } from '../src/constants/lessons.js';

// 1. Hand angles
assert.equal(getHourAngle(12, 0), 0);
assert.equal(getHourAngle(3, 0), 90);
assert.equal(getHourAngle(6, 0), 180);
assert.equal(getHourAngle(1, 30), 45);
assert.equal(getHourAngle(4, 30), 135);
assert.equal(getMinuteAngle(0), 0);
assert.equal(getMinuteAngle(15), 90);
assert.equal(getMinuteAngle(30), 180);
assert.equal(getMinuteAngle(45), 270);

// 2. Pointer angles & snapping
assert.equal(Math.round(pointToClockAngle(100, 0, 100, 100)), 0);
assert.equal(Math.round(pointToClockAngle(200, 100, 100, 100)), 90);
assert.equal(Math.round(pointToClockAngle(100, 200, 100, 100)), 180);
assert.equal(Math.round(pointToClockAngle(0, 100, 100, 100)), 270);
assert.equal(angleToHour(0), 12);
assert.equal(angleToHour(90), 3);
assert.equal(angleToHour(180), 6);
assert.equal(angleToMinute(180), 30);
assert.equal(angleToMinute(92, 5), 15);

// 3. Formatting & comparisons
assert.equal(formatTime12(4, 30), '4:30');
assert.equal(formatTime12(7, 0, 'AM'), '7:00 AM');
assert.equal(timesMatch(4, 30, 4, 30), true);
assert.equal(timesMatch(4, 30, 4, 31, 0), false);
assert.equal(timesMatch(12, 59, 1, 0, 1), true);
assert.equal(nextHour12(3), 4);
assert.equal(nextHour12(12), 1);

// 4. Elapsed time & addition
assert.deepEqual(addMinutes12(6, 0, 30), { hour: 6, minute: 30 });
assert.deepEqual(addMinutes12(8, 45, 30), { hour: 9, minute: 15 });
assert.equal(elapsedMinutes12(2, 0, 2, 30), 30);
assert.equal(elapsedMinutes12(4, 0, 5, 0), 60);
assert.equal(elapsedMinutes12(5, 30, 7, 0), 90);
assert.equal(formatDuration(30), '30 minutes');
assert.equal(formatDuration(60), '1 hour');
assert.equal(formatDuration(90), '1 hour 30 minutes');

// 5. Verify every generated challenge has its answer inside options & 4 unique choices
for (const level of ['easy', 'medium', 'hard']) {
  const qs = generateChallengeQuestions(level);
  assert.ok(qs.length >= 6, `${level} should have at least 6 questions`);
  for (const q of qs) {
    assert.equal(q.options.length, 4, `${q.id} should have 4 options`);
    assert.equal(new Set(q.options).size, 4, `${q.id} options should be unique`);
    assert.ok(q.options.includes(q.answer), `${q.id} answer "${q.answer}" missing from options`);
    assert.ok(q.explanation.length > 5, `${q.id} missing explanation`);
  }
}

// 6. Verify required Level 1 Daily Routine items exist
const l1 = ROUTINE_LEVELS[0].items.map((x) => `${x.title} - ${x.timeLabel}`);
for (const req of [
  'Wake Up - 7:00 AM',
  'Breakfast - 8:00 AM',
  'Go to School - 9:00 AM',
  'Lunch - 1:00 PM',
  'Play Time - 4:00 PM',
  'Dinner - 7:00 PM',
  'Sleep - 9:00 PM',
]) {
  assert.ok(l1.includes(req), `Missing routine item: ${req}`);
}

// 7. Verify lessons count covers A/B/C/D
assert.ok(LESSONS.length >= 12);

console.log('All ClockWise Kids time logic & content checks PASSED!');
