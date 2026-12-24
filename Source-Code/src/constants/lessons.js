/**
 * Structured lessons for Learn the Clock.
 * Topics:
 *   A. Understanding the clock (numbers, hour hand, minute hand)
 *   B. Full hours (1:00 to 6:00)
 *   C. Half-hours (1:30 to 4:30)
 *   D. Understanding minutes (5-minute intervals & reading minutes)
 */

export const LESSON_TOPICS = [
  { id: 'basics', label: 'A. Basics', color: 'sky' },
  { id: 'full-hours', label: 'B. Full Hours', color: 'amber' },
  { id: 'half-hours', label: 'C. Half-Hours', color: 'pink' },
  { id: 'minutes', label: 'D. Minutes', color: 'emerald' },
];

export const LESSONS = [
  // A. Understanding the clock
  {
    id: 'basics-numbers',
    topicId: 'basics',
    topicKey: 'clockBasics',
    topicLabel: 'A. Understanding the Clock',
    title: 'Meet the Numbers 1 to 12',
    hour: 12,
    minute: 0,
    highlight: 'numbers',
    showMinuteLabels: false,
    tip: 'The clock goes around in a circle from 1 all the way to 12!',
    explanation:
      'Every analogue clock has 12 big numbers around its face. Number 12 sits right at the top, 6 is at the bottom, 3 is on the right, and 9 is on the left.',
    examples: [
      { label: 'Top', hour: 12, minute: 0 },
      { label: 'Right', hour: 3, minute: 0 },
      { label: 'Bottom', hour: 6, minute: 0 },
      { label: 'Left', hour: 9, minute: 0 },
    ],
  },
  {
    id: 'basics-hour-hand',
    topicId: 'basics',
    topicKey: 'clockBasics',
    topicLabel: 'A. Understanding the Clock',
    title: 'The Short Hour Hand',
    hour: 3,
    minute: 0,
    highlight: 'hour',
    showMinuteLabels: false,
    tip: 'Short hand = Hour hand. It moves slowly!',
    explanation:
      'The shorter, thicker blue hand is the hour hand. It points to the hour number. Here it points right at 3, so the hour is 3.',
    examples: [
      { label: 'Hour 2', hour: 2, minute: 0 },
      { label: 'Hour 3', hour: 3, minute: 0 },
      { label: 'Hour 7', hour: 7, minute: 0 },
      { label: 'Hour 10', hour: 10, minute: 0 },
    ],
  },
  {
    id: 'basics-minute-hand',
    topicId: 'basics',
    topicKey: 'clockBasics',
    topicLabel: 'A. Understanding the Clock',
    title: 'The Long Minute Hand',
    hour: 3,
    minute: 0,
    highlight: 'minute',
    showMinuteLabels: true,
    tip: 'Long hand = Minute hand. It zooms faster around the clock!',
    explanation:
      'The longer pink hand is the minute hand. It counts the minutes around the clock. When it points straight up to 12, it means 00 minutes — "o\'clock"!',
    examples: [
      { label: '00 min', hour: 3, minute: 0 },
      { label: '15 min', hour: 3, minute: 15 },
      { label: '30 min', hour: 3, minute: 30 },
      { label: '45 min', hour: 3, minute: 45 },
    ],
  },

  // B. Full hours
  {
    id: 'full-1-to-2',
    topicId: 'full-hours',
    topicKey: 'fullHours',
    topicLabel: 'B. Full Hours',
    title: '1:00 and 2:00 (O\'Clock)',
    hour: 1,
    minute: 0,
    highlight: 'both',
    showMinuteLabels: false,
    tip: 'When the long hand points to 12, say "o\'clock"!',
    explanation:
      'When the short blue hand points to 1 and the long pink hand points to 12, the time is 1:00 (one o\'clock). Move the short hand to 2 for 2:00!',
    examples: [
      { label: '1:00', hour: 1, minute: 0 },
      { label: '2:00', hour: 2, minute: 0 },
    ],
  },
  {
    id: 'full-3-to-4',
    topicId: 'full-hours',
    topicKey: 'fullHours',
    topicLabel: 'B. Full Hours',
    title: '3:00 and 4:00 (O\'Clock)',
    hour: 3,
    minute: 0,
    highlight: 'both',
    showMinuteLabels: false,
    tip: '3:00 makes a neat L-shape corner on the clock!',
    explanation:
      'At 3:00, the short hand points right at 3 and the long hand points up at 12. One hour later, the short hand moves to 4 to show 4:00.',
    examples: [
      { label: '3:00', hour: 3, minute: 0 },
      { label: '4:00', hour: 4, minute: 0 },
    ],
  },
  {
    id: 'full-5-to-6',
    topicId: 'full-hours',
    topicKey: 'fullHours',
    topicLabel: 'B. Full Hours',
    title: '5:00 and 6:00 (O\'Clock)',
    hour: 5,
    minute: 0,
    highlight: 'both',
    showMinuteLabels: false,
    tip: '6:00 makes a straight line from top (12) to bottom (6)!',
    explanation:
      'At 5:00, the short hand points to 5 and the long hand stays at 12. At 6:00, the two hands make a straight vertical line across the clock!',
    examples: [
      { label: '5:00', hour: 5, minute: 0 },
      { label: '6:00', hour: 6, minute: 0 },
    ],
  },
  {
    id: 'full-review',
    topicId: 'full-hours',
    topicKey: 'fullHours',
    topicLabel: 'B. Full Hours',
    title: 'Full Hours Practice Tour',
    hour: 4,
    minute: 0,
    highlight: 'both',
    showMinuteLabels: false,
    tip: 'Tap each button below to see 1:00 through 6:00!',
    explanation:
      'Notice the pattern? For every full hour, the long minute hand always stays on 12 while the short hour hand points right at the hour number.',
    examples: [
      { label: '1:00', hour: 1, minute: 0 },
      { label: '2:00', hour: 2, minute: 0 },
      { label: '3:00', hour: 3, minute: 0 },
      { label: '4:00', hour: 4, minute: 0 },
      { label: '5:00', hour: 5, minute: 0 },
      { label: '6:00', hour: 6, minute: 0 },
    ],
  },

  // C. Half-hours
  {
    id: 'half-1-30',
    topicId: 'half-hours',
    topicKey: 'halfHours',
    topicLabel: 'C. Half-Hours',
    title: 'What Is Half Past? (1:30)',
    hour: 1,
    minute: 30,
    highlight: 'minute',
    showMinuteLabels: true,
    tip: 'Long hand on 6 = 30 minutes (half past)!',
    explanation:
      'One full hour has 60 minutes, so half an hour is 30 minutes! At 1:30, the long hand points straight down to 6, and the short hand sits halfway between 1 and 2.',
    examples: [
      { label: '1:00', hour: 1, minute: 0 },
      { label: '1:30', hour: 1, minute: 30 },
    ],
  },
  {
    id: 'half-2-30',
    topicId: 'half-hours',
    topicKey: 'halfHours',
    topicLabel: 'C. Half-Hours',
    title: 'Half Past Two (2:30)',
    hour: 2,
    minute: 30,
    highlight: 'both',
    showMinuteLabels: true,
    tip: 'Look between 2 and 3 — the short hand is right in the middle!',
    explanation:
      'At 2:30, the hour hand is halfway between 2 and 3 (so the hour is still 2). The minute hand points down to 6 for 30 minutes.',
    examples: [
      { label: '2:00', hour: 2, minute: 0 },
      { label: '2:30', hour: 2, minute: 30 },
    ],
  },
  {
    id: 'half-3-30',
    topicId: 'half-hours',
    topicKey: 'halfHours',
    topicLabel: 'C. Half-Hours',
    title: 'Half Past Three (3:30)',
    hour: 3,
    minute: 30,
    highlight: 'both',
    showMinuteLabels: true,
    tip: 'Always read the number the short hand just PASSED.',
    explanation:
      'At 3:30, the short hand just passed 3 and is walking toward 4. So we say "three thirty" or "half past three"!',
    examples: [
      { label: '3:00', hour: 3, minute: 0 },
      { label: '3:30', hour: 3, minute: 30 },
    ],
  },
  {
    id: 'half-4-30',
    topicId: 'half-hours',
    topicKey: 'halfHours',
    topicLabel: 'C. Half-Hours',
    title: 'Half Past Four (4:30) Tour',
    hour: 4,
    minute: 30,
    highlight: 'both',
    showMinuteLabels: true,
    tip: 'Tap all four half-hours to spot the pattern!',
    explanation:
      'Every half-hour ends with :30 and puts the long hand on 6. The short hand always rests halfway between the current hour and the next hour.',
    examples: [
      { label: '1:30', hour: 1, minute: 30 },
      { label: '2:30', hour: 2, minute: 30 },
      { label: '3:30', hour: 3, minute: 30 },
      { label: '4:30', hour: 4, minute: 30 },
    ],
  },

  // D. Understanding minutes
  {
    id: 'minutes-skip-5',
    topicId: 'minutes',
    topicKey: 'minutes',
    topicLabel: 'D. Understanding Minutes',
    title: 'Count by 5s Around the Clock',
    hour: 12,
    minute: 5,
    highlight: 'minute',
    showMinuteLabels: true,
    tip: 'Each big number means 5 minutes more!',
    explanation:
      'See the tiny tick marks? There are 5 tiny steps between each big number! So 1 = 5 min, 2 = 10 min, 3 = 15 min, 4 = 20 min, 5 = 25 min, and 6 = 30 min.',
    examples: [
      { label: ':05', hour: 12, minute: 5 },
      { label: ':10', hour: 12, minute: 10 },
      { label: ':15', hour: 12, minute: 15 },
      { label: ':20', hour: 12, minute: 20 },
      { label: ':25', hour: 12, minute: 25 },
      { label: ':30', hour: 12, minute: 30 },
    ],
  },
  {
    id: 'minutes-35-to-55',
    topicId: 'minutes',
    topicKey: 'minutes',
    topicLabel: 'D. Understanding Minutes',
    title: 'Second Half: 35 to 55 Minutes',
    hour: 12,
    minute: 45,
    highlight: 'minute',
    showMinuteLabels: true,
    tip: 'Keep counting by 5s all the way to 60!',
    explanation:
      'After 30 minutes at 6, keep counting by 5s: 7 = 35, 8 = 40, 9 = 45, 10 = 50, 11 = 55! At 12, you reach 60 minutes — a brand-new hour starts.',
    examples: [
      { label: ':35', hour: 12, minute: 35 },
      { label: ':40', hour: 12, minute: 40 },
      { label: ':45', hour: 12, minute: 45 },
      { label: ':50', hour: 12, minute: 50 },
      { label: ':55', hour: 12, minute: 55 },
    ],
  },
  {
    id: 'minutes-reading',
    topicId: 'minutes',
    topicKey: 'minutes',
    topicLabel: 'D. Understanding Minutes',
    title: 'Read Any Minute Time!',
    hour: 4,
    minute: 15,
    highlight: 'both',
    showMinuteLabels: true,
    tip: 'Step 1: Read the hour hand. Step 2: Count minutes by 5s + tiny ticks!',
    explanation:
      'To read 4:15: the short hand passed 4 (hour is 4), and the long hand points to 3 (3 × 5 = 15 minutes). For 8:22, count to 4 (20 min) plus 2 tiny ticks!',
    examples: [
      { label: '4:15', hour: 4, minute: 15 },
      { label: '6:20', hour: 6, minute: 20 },
      { label: '8:22', hour: 8, minute: 22 },
      { label: '10:45', hour: 10, minute: 45 },
    ],
  },
];
