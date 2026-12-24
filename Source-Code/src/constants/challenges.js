import {
  addMinutes12,
  elapsedMinutes12,
  formatDuration,
  formatTime12,
  nextHour12,
  normalizeHour12,
} from '../utils/timeLogic.js';

/**
 * Generates mathematically verified Time Challenge questions across
 * Easy, Medium, and Hard difficulty levels.
 */

export const CHALLENGE_LEVELS = [
  {
    id: 'easy',
    title: 'Easy Explorer',
    badge: 'Level 1',
    subtitle: 'Clock numbers & full hours',
    color: 'from-[#86EFAC] to-[#38BDF8]',
    cardBg: 'bg-[#ECFDF5]',
    border: 'border-[#6EE7B7]',
    text: 'text-[#065F46]',
    timerSeconds: 90,
  },
  {
    id: 'medium',
    title: 'Minute Detective',
    badge: 'Level 2',
    subtitle: 'Half-hours & 5-minute intervals',
    color: 'from-[#FDE68A] to-[#F9A8D4]',
    cardBg: 'bg-[#FFFBEB]',
    border: 'border-[#FCD34D]',
    text: 'text-[#92400E]',
    timerSeconds: 120,
  },
  {
    id: 'hard',
    title: 'Time Master',
    badge: 'Level 3',
    subtitle: 'Elapsed time & word problems',
    color: 'from-[#C4B5FD] to-[#FB7185]',
    cardBg: 'bg-[#F5F3FF]',
    border: 'border-[#C4B5FD]',
    text: 'text-[#5B21B6]',
    timerSeconds: 150,
  },
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function uniqueOptions(correct, candidates) {
  const set = new Set([correct]);
  for (const c of shuffle(candidates)) {
    if (set.size >= 4) break;
    if (c !== correct) set.add(c);
  }
  return shuffle(Array.from(set));
}

function makeClockTimeOptions(hour, minute, minuteStep = 60) {
  const correct = formatTime12(hour, minute);
  const candidates = [];
  if (minuteStep === 60) {
    candidates.push(
      formatTime12(normalizeHour12(hour + 1), 0),
      formatTime12(normalizeHour12(hour - 1), 0),
      formatTime12(normalizeHour12(hour + 2), 0),
      formatTime12(normalizeHour12(hour + 3), 0),
    );
  } else {
    const offsets = [5, -5, 10, -10, 15, -15, 30, 60];
    for (const d of offsets) {
      const t = addMinutes12(hour, minute, d);
      candidates.push(formatTime12(t.hour, t.minute));
    }
  }
  return uniqueOptions(correct, candidates);
}

export function generateChallengeQuestions(levelId) {
  if (levelId === 'easy') {
    const clock1Hour = 2;
    const clock2Hour = 5;
    const clock3Hour = 8;
    const afterHour = 3;
    const nextH = nextHour12(afterHour);

    return [
      {
        id: 'e1',
        topicKey: 'fullHours',
        prompt: 'What time is shown on the clock?',
        clock: { hour: clock1Hour, minute: 0, showMinuteLabels: false },
        options: makeClockTimeOptions(clock1Hour, 0, 60),
        answer: formatTime12(clock1Hour, 0),
        explanation: 'The short hand points to 2 and the long hand points to 12, so it is 2:00.',
      },
      {
        id: 'e2',
        topicKey: 'clockBasics',
        prompt: 'Which number sits right at the TOP of a clock?',
        clock: { hour: 12, minute: 0, showMinuteLabels: false, highlight: 'numbers' },
        options: uniqueOptions('12', ['6', '3', '9', '1']),
        answer: '12',
        explanation: 'Number 12 is always at the very top of an analogue clock.',
      },
      {
        id: 'e3',
        topicKey: 'fullHours',
        prompt: 'What time comes 1 hour after 3:00?',
        clock: { hour: afterHour, minute: 0, showMinuteLabels: false },
        options: makeClockTimeOptions(nextH, 0, 60),
        answer: formatTime12(nextH, 0),
        explanation: 'One hour after 3:00 is 4:00!',
      },
      {
        id: 'e4',
        topicKey: 'clockBasics',
        prompt: 'Which hand is the SHORTER hand that shows the hour?',
        clock: { hour: 4, minute: 0, showMinuteLabels: false, highlight: 'hour' },
        options: uniqueOptions('Hour hand', ['Minute hand', 'Second hand', 'Magic hand']),
        answer: 'Hour hand',
        explanation: 'The short, thick blue hand is the hour hand!',
      },
      {
        id: 'e5',
        topicKey: 'fullHours',
        prompt: 'What time is shown on the clock?',
        clock: { hour: clock2Hour, minute: 0, showMinuteLabels: false },
        options: makeClockTimeOptions(clock2Hour, 0, 60),
        answer: formatTime12(clock2Hour, 0),
        explanation: 'The short hand points at 5 and the long hand is on 12: it is 5:00.',
      },
      {
        id: 'e6',
        topicKey: 'clockBasics',
        prompt: 'Which number is at the very BOTTOM of a clock?',
        clock: { hour: 6, minute: 0, showMinuteLabels: false, highlight: 'numbers' },
        options: uniqueOptions('6', ['12', '3', '9', '5']),
        answer: '6',
        explanation: 'Number 6 sits at the bottom, right across from 12!',
      },
      {
        id: 'e7',
        topicKey: 'fullHours',
        prompt: 'What time is shown on the clock?',
        clock: { hour: clock3Hour, minute: 0, showMinuteLabels: false },
        options: makeClockTimeOptions(clock3Hour, 0, 60),
        answer: formatTime12(clock3Hour, 0),
        explanation: 'Short hand on 8 and long hand on 12 means 8:00.',
      },
    ];
  }

  if (levelId === 'medium') {
    const minsBetween = elapsedMinutes12(2, 0, 2, 30);
    return [
      {
        id: 'm1',
        topicKey: 'halfHours',
        prompt: 'What time is shown on the clock?',
        clock: { hour: 1, minute: 30, showMinuteLabels: true },
        options: makeClockTimeOptions(1, 30, 15),
        answer: formatTime12(1, 30),
        explanation: 'The short hand is halfway between 1 and 2, and the long hand is on 6 (:30), so it is 1:30.',
      },
      {
        id: 'm2',
        topicKey: 'halfHours',
        prompt: 'How many minutes are between 2:00 and 2:30?',
        clock: { hour: 2, minute: 30, showMinuteLabels: true },
        options: uniqueOptions(`${minsBetween} minutes`, ['15 minutes', '45 minutes', '60 minutes', '20 minutes']),
        answer: `${minsBetween} minutes`,
        explanation: 'From :00 to :30 is half an hour, which is exactly 30 minutes!',
      },
      {
        id: 'm3',
        topicKey: 'minutes',
        prompt: 'When the long minute hand points to 3, how many minutes is that?',
        clock: { hour: 12, minute: 15, showMinuteLabels: true, highlight: 'minute' },
        options: uniqueOptions('15 minutes', ['3 minutes', '10 minutes', '20 minutes', '30 minutes']),
        answer: '15 minutes',
        explanation: 'Count by 5s: 1→5, 2→10, 3→15 minutes!',
      },
      {
        id: 'm4',
        topicKey: 'halfHours',
        prompt: 'What time is shown on the clock?',
        clock: { hour: 4, minute: 30, showMinuteLabels: true },
        options: makeClockTimeOptions(4, 30, 15),
        answer: formatTime12(4, 30),
        explanation: 'The short hand passed 4 and the long hand is on 6, showing 4:30.',
      },
      {
        id: 'm5',
        topicKey: 'minutes',
        prompt: 'What time is shown on the clock?',
        clock: { hour: 6, minute: 20, showMinuteLabels: true },
        options: makeClockTimeOptions(6, 20, 5),
        answer: formatTime12(6, 20),
        explanation: 'Short hand on 6 and long hand on 4 (4 × 5 = 20 minutes) means 6:20.',
      },
      {
        id: 'm6',
        topicKey: 'minutes',
        prompt: 'When the minute hand points to 9, how many minutes past the hour is it?',
        clock: { hour: 12, minute: 45, showMinuteLabels: true, highlight: 'minute' },
        options: uniqueOptions('45 minutes', ['35 minutes', '40 minutes', '50 minutes', '9 minutes']),
        answer: '45 minutes',
        explanation: 'Counting by 5s: 9 × 5 = 45 minutes!',
      },
      {
        id: 'm7',
        topicKey: 'minutes',
        prompt: 'What time is shown on the clock?',
        clock: { hour: 9, minute: 10, showMinuteLabels: true },
        options: makeClockTimeOptions(9, 10, 5),
        answer: formatTime12(9, 10),
        explanation: 'Short hand passed 9 and long hand points to 2 (2 × 5 = 10), so it is 9:10.',
      },
    ];
  }

  // HARD: Elapsed time & daily-life word problems
  const playDur = elapsedMinutes12(4, 0, 5, 0);
  const after630 = addMinutes12(6, 0, 30);
  const movieDur = elapsedMinutes12(2, 15, 3, 0);
  const bakeEnd = addMinutes12(10, 20, 25);
  const readDur = elapsedMinutes12(7, 30, 8, 30);
  const busEnd = addMinutes12(8, 45, 30);
  const dinnerDiff = elapsedMinutes12(5, 30, 7, 0);

  return [
    {
      id: 'h1',
      topicKey: 'elapsedTime',
      prompt: 'If you start playing at 4:00 PM and finish at 5:00 PM, how long did you play?',
      clock: { hour: 4, minute: 0, showMinuteLabels: true },
      options: uniqueOptions(formatDuration(playDur), ['30 minutes', '2 hours', '45 minutes', '1 hour 30 minutes']),
      answer: formatDuration(playDur),
      explanation: 'From 4:00 PM to 5:00 PM is exactly 1 full hour (60 minutes)!',
    },
    {
      id: 'h2',
      topicKey: 'elapsedTime',
      prompt: 'What time will it be 30 minutes after 6:00?',
      clock: { hour: 6, minute: 0, showMinuteLabels: true },
      options: makeClockTimeOptions(after630.hour, after630.minute, 15),
      answer: formatTime12(after630.hour, after630.minute),
      explanation: '6:00 plus 30 minutes moves the minute hand to 6, making it 6:30.',
    },
    {
      id: 'h3',
      topicKey: 'elapsedTime',
      prompt: 'A cartoon starts at 2:15 and ends at 3:00. How long is it?',
      clock: { hour: 2, minute: 15, showMinuteLabels: true },
      options: uniqueOptions(formatDuration(movieDur), ['30 minutes', '1 hour', '25 minutes', '50 minutes']),
      answer: formatDuration(movieDur),
      explanation: 'From 2:15 to 3:00 is 60 − 15 = 45 minutes!',
    },
    {
      id: 'h4',
      topicKey: 'elapsedTime',
      prompt: 'Cookies go in the oven at 10:20 for 25 minutes. When are they ready?',
      clock: { hour: 10, minute: 20, showMinuteLabels: true },
      options: makeClockTimeOptions(bakeEnd.hour, bakeEnd.minute, 5),
      answer: formatTime12(bakeEnd.hour, bakeEnd.minute),
      explanation: '20 + 25 = 45 minutes, so the cookies are ready at 10:45!',
    },
    {
      id: 'h5',
      topicKey: 'elapsedTime',
      prompt: 'You read from 7:30 PM until 8:30 PM. How long did you read?',
      clock: { hour: 7, minute: 30, showMinuteLabels: true },
      options: uniqueOptions(formatDuration(readDur), ['30 minutes', '45 minutes', '2 hours', '15 minutes']),
      answer: formatDuration(readDur),
      explanation: 'From 7:30 PM to 8:30 PM is exactly 1 hour!',
    },
    {
      id: 'h6',
      topicKey: 'elapsedTime',
      prompt: 'The school bus leaves at 8:45 and arrives 30 minutes later. What time is that?',
      clock: { hour: 8, minute: 45, showMinuteLabels: true },
      options: makeClockTimeOptions(busEnd.hour, busEnd.minute, 5),
      answer: formatTime12(busEnd.hour, busEnd.minute),
      explanation: '15 minutes brings you to 9:00, and 15 more minutes brings you to 9:15!',
    },
    {
      id: 'h7',
      topicKey: 'elapsedTime',
      prompt: 'How long is it from 5:30 PM to 7:00 PM?',
      clock: { hour: 5, minute: 30, showMinuteLabels: true },
      options: uniqueOptions(formatDuration(dinnerDiff), ['1 hour', '2 hours', '45 minutes', '2 hours 30 minutes']),
      answer: formatDuration(dinnerDiff),
      explanation: 'From 5:30 to 6:30 is 1 hour, plus 30 minutes to 7:00 = 1 hour 30 minutes!',
    },
  ];
}
