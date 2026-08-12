import dayjs from 'dayjs';

/**
 * Calculates exact age in Years, Months, and Days between birthDate and targetDate (default: today).
 * Properly handles leap years and variable month lengths.
 */
export function calculateExactAge(birthDate, targetDate = dayjs()) {
  if (!birthDate || !dayjs(birthDate).isValid()) {
    return null;
  }

  const start = dayjs(birthDate).startOf('day');
  const end = dayjs(targetDate).startOf('day');

  if (end.isBefore(start)) {
    throw new Error('Birthdate cannot be in the future.');
  }

  let years = end.year() - start.year();
  let months = end.month() - start.month();
  let days = end.date() - start.date();

  // If days difference is negative, adjust by taking days from previous month
  if (days < 0) {
    months -= 1;
    // Days in previous month relative to target date
    const daysInPrevMonth = end.subtract(1, 'month').daysInMonth();
    days += daysInPrevMonth;
  }

  // If months difference is negative, adjust by taking 1 year
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { years, months, days };
}

/**
 * Calculates cumulative life metrics (total days, weeks, months, hours, minutes).
 */
export function calculateCumulativeStats(birthDate, targetDate = dayjs()) {
  if (!birthDate || !dayjs(birthDate).isValid()) return null;

  const start = dayjs(birthDate).startOf('day');
  const end = dayjs(targetDate);

  const totalDays = end.diff(start, 'day');
  const totalMonths = end.diff(start, 'month');
  const totalWeeks = Math.floor(totalDays / 7);
  const remainingDaysInWeek = totalDays % 7;
  const totalHours = end.diff(start, 'hour');
  const totalMinutes = end.diff(start, 'minute');

  return {
    totalDays,
    totalMonths,
    totalWeeks,
    remainingDaysInWeek,
    totalHours,
    totalMinutes,
    dayOfWeek: start.format('dddd'),
  };
}

/**
 * Calculates next birthday countdown (days, months remaining).
 */
export function calculateNextBirthday(birthDate, targetDate = dayjs()) {
  if (!birthDate || !dayjs(birthDate).isValid()) return null;

  const start = dayjs(birthDate).startOf('day');
  const today = dayjs(targetDate).startOf('day');

  // Next birthday in current year
  let nextBday = start.year(today.year());

  // If birthday already passed this year, set to next year
  if (nextBday.isBefore(today)) {
    nextBday = nextBday.add(1, 'year');
  }

  const daysRemaining = nextBday.diff(today, 'day');
  const dayOfWeek = nextBday.format('dddd');

  // Exact breakdown for countdown
  let monthsRemaining = nextBday.month() - today.month();
  let extraDays = nextBday.date() - today.date();

  if (extraDays < 0) {
    monthsRemaining -= 1;
    const daysInPrev = nextBday.subtract(1, 'month').daysInMonth();
    extraDays += daysInPrev;
  }

  if (monthsRemaining < 0) {
    monthsRemaining += 12;
  }

  return {
    nextBdayDate: nextBday.format('MMMM D, YYYY'),
    daysRemaining,
    monthsRemaining,
    extraDays,
    dayOfWeek,
    isToday: daysRemaining === 0,
  };
}
