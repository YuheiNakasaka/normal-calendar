import type { CalendarDay, CalendarMonth } from './types';
import { isHoliday, isSaturday, isSunday } from './holidays';

const MONTH_NAMES = [
  '1月', '2月', '3月', '4月', '5月', '6月',
  '7月', '8月', '9月', '10月', '11月', '12月'
];

/**
 * Get the number of days in a given month
 */
export function getDaysInMonth(year: number, month: number): number {
  // JavaScript Date uses 0-based months, so month 0 = January
  // Setting day to 0 gets the last day of the previous month
  return new Date(year, month, 0).getDate();
}

/**
 * Get the day of week for the first day of a month
 * Returns 0 (Sunday) to 6 (Saturday)
 */
export function getFirstDayOfMonth(year: number, month: number): number {
  // JavaScript Date uses 0-based months
  return new Date(year, month - 1, 1).getDay();
}

/**
 * Get the day of week for a specific date
 */
export function getDayOfWeek(year: number, month: number, date: number): number {
  return new Date(year, month - 1, date).getDay();
}

/**
 * Generate calendar data for a specific month
 * @param year - The year (e.g., 2025)
 * @param month - The month (1-12)
 */
export function generateCalendarMonth(year: number, month: number): CalendarMonth {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDayOfWeek = getFirstDayOfMonth(year, month);

  const days: CalendarDay[] = [];

  // Add padding days from previous month
  if (firstDayOfWeek > 0) {
    const prevMonth = month === 1 ? 12 : month - 1;
    const prevYear = month === 1 ? year - 1 : year;
    const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth);

    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      const date = daysInPrevMonth - i;
      const dayOfWeek = getDayOfWeek(prevYear, prevMonth, date);
      const holidayInfo = isHoliday(prevYear, prevMonth, date, dayOfWeek);

      days.push({
        date,
        month: prevMonth,
        year: prevYear,
        dayOfWeek,
        isCurrentMonth: false,
        isHoliday: holidayInfo.isHoliday,
        holidayName: holidayInfo.name,
        isSaturday: isSaturday(dayOfWeek),
        isSunday: isSunday(dayOfWeek),
      });
    }
  }

  // Add days of current month
  for (let date = 1; date <= daysInMonth; date++) {
    const dayOfWeek = getDayOfWeek(year, month, date);
    const holidayInfo = isHoliday(year, month, date, dayOfWeek);

    days.push({
      date,
      month,
      year,
      dayOfWeek,
      isCurrentMonth: true,
      isHoliday: holidayInfo.isHoliday,
      holidayName: holidayInfo.name,
      isSaturday: isSaturday(dayOfWeek),
      isSunday: isSunday(dayOfWeek),
    });
  }

  // Add padding days from next month to complete the last week
  const remainingDays = 7 - (days.length % 7);
  if (remainingDays < 7) {
    const nextMonth = month === 12 ? 1 : month + 1;
    const nextYear = month === 12 ? year + 1 : year;

    for (let date = 1; date <= remainingDays; date++) {
      const dayOfWeek = getDayOfWeek(nextYear, nextMonth, date);
      const holidayInfo = isHoliday(nextYear, nextMonth, date, dayOfWeek);

      days.push({
        date,
        month: nextMonth,
        year: nextYear,
        dayOfWeek,
        isCurrentMonth: false,
        isHoliday: holidayInfo.isHoliday,
        holidayName: holidayInfo.name,
        isSaturday: isSaturday(dayOfWeek),
        isSunday: isSunday(dayOfWeek),
      });
    }
  }

  return {
    year,
    month,
    monthName: MONTH_NAMES[month - 1],
    days,
  };
}

/**
 * Generate multiple consecutive calendar months
 */
export function generateCalendarMonths(startYear: number, startMonth: number, count: number): CalendarMonth[] {
  const months: CalendarMonth[] = [];
  let currentYear = startYear;
  let currentMonth = startMonth;

  for (let i = 0; i < count; i++) {
    months.push(generateCalendarMonth(currentYear, currentMonth));

    // Move to next month
    currentMonth++;
    if (currentMonth > 12) {
      currentMonth = 1;
      currentYear++;
    }
  }

  return months;
}
