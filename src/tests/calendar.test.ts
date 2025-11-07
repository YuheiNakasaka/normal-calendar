import { describe, it, expect } from 'vitest';
import {
  getDaysInMonth,
  getFirstDayOfMonth,
  getDayOfWeek,
  generateCalendarMonth,
  generateCalendarMonths
} from '../lib/calendar';

describe('getDaysInMonth', () => {
  it('should return correct days for regular months', () => {
    expect(getDaysInMonth(2025, 1)).toBe(31); // January
    expect(getDaysInMonth(2025, 4)).toBe(30); // April
    expect(getDaysInMonth(2025, 11)).toBe(30); // November
    expect(getDaysInMonth(2025, 12)).toBe(31); // December
  });

  it('should handle February in non-leap years', () => {
    expect(getDaysInMonth(2025, 2)).toBe(28);
    expect(getDaysInMonth(2023, 2)).toBe(28);
  });

  it('should handle February in leap years', () => {
    expect(getDaysInMonth(2024, 2)).toBe(29);
    expect(getDaysInMonth(2020, 2)).toBe(29);
    expect(getDaysInMonth(2000, 2)).toBe(29);
  });

  it('should handle century years correctly', () => {
    expect(getDaysInMonth(1900, 2)).toBe(28); // Not a leap year
    expect(getDaysInMonth(2000, 2)).toBe(29); // Leap year
  });
});

describe('getFirstDayOfMonth', () => {
  it('should return correct day of week for first day of month', () => {
    // November 2025 starts on a Saturday (6)
    expect(getFirstDayOfMonth(2025, 11)).toBe(6);

    // December 2025 starts on a Monday (1)
    expect(getFirstDayOfMonth(2025, 12)).toBe(1);

    // January 2025 starts on a Wednesday (3)
    expect(getFirstDayOfMonth(2025, 1)).toBe(3);
  });

  it('should work for past dates', () => {
    // January 2000 started on a Saturday (6)
    expect(getFirstDayOfMonth(2000, 1)).toBe(6);
  });

  it('should work for future dates', () => {
    // January 2030 will start on a Tuesday (2)
    expect(getFirstDayOfMonth(2030, 1)).toBe(2);
  });
});

describe('getDayOfWeek', () => {
  it('should return correct day of week for specific dates', () => {
    // November 7, 2025 is a Friday (5)
    expect(getDayOfWeek(2025, 11, 7)).toBe(5);

    // January 1, 2025 is a Wednesday (3)
    expect(getDayOfWeek(2025, 1, 1)).toBe(3);
  });

  it('should handle weekends', () => {
    // November 1, 2025 is a Saturday (6)
    expect(getDayOfWeek(2025, 11, 1)).toBe(6);

    // November 2, 2025 is a Sunday (0)
    expect(getDayOfWeek(2025, 11, 2)).toBe(0);
  });
});

describe('generateCalendarMonth', () => {
  it('should generate correct calendar data for November 2025', () => {
    const calendar = generateCalendarMonth(2025, 11);

    expect(calendar.year).toBe(2025);
    expect(calendar.month).toBe(11);
    expect(calendar.monthName).toBe('11月');

    // November 2025 has 30 days
    const currentMonthDays = calendar.days.filter(d => d.isCurrentMonth);
    expect(currentMonthDays).toHaveLength(30);

    // First day of November 2025 is Saturday
    const firstDay = calendar.days.find(d => d.isCurrentMonth && d.date === 1);
    expect(firstDay?.dayOfWeek).toBe(6);
    expect(firstDay?.isSaturday).toBe(true);
  });

  it('should include padding days from previous month', () => {
    const calendar = generateCalendarMonth(2025, 11);

    // November 2025 starts on Saturday (day 6), so we need 6 padding days (Sun-Fri)
    const prevMonthDays = calendar.days.filter(d => !d.isCurrentMonth && d.month === 10);
    expect(prevMonthDays).toHaveLength(6);

    // First padding day should be October 26 (Sunday)
    expect(prevMonthDays[0].date).toBe(26);
    expect(prevMonthDays[0].dayOfWeek).toBe(0); // Sunday
  });

  it('should include padding days to complete weeks', () => {
    const calendar = generateCalendarMonth(2025, 11);

    // Total days should be a multiple of 7
    expect(calendar.days.length % 7).toBe(0);
  });

  it('should mark holidays correctly', () => {
    const calendar = generateCalendarMonth(2025, 11);

    // November 3, 2025 is Culture Day (national holiday)
    const cultureDay = calendar.days.find(d => d.isCurrentMonth && d.date === 3);
    expect(cultureDay?.isHoliday).toBe(true);

    // November 23, 2025 is Labor Thanksgiving Day
    const laborDay = calendar.days.find(d => d.isCurrentMonth && d.date === 23);
    expect(laborDay?.isHoliday).toBe(true);

    // All Saturdays should be marked as holidays
    const saturdays = calendar.days.filter(d => d.isCurrentMonth && d.isSaturday);
    saturdays.forEach(day => {
      expect(day.isHoliday).toBe(true);
    });

    // All Sundays should be marked as holidays
    const sundays = calendar.days.filter(d => d.isCurrentMonth && d.isSunday);
    sundays.forEach(day => {
      expect(day.isHoliday).toBe(true);
    });
  });

  it('should handle month boundaries correctly', () => {
    // Test December (month 12)
    const dec = generateCalendarMonth(2025, 12);
    expect(dec.month).toBe(12);
    expect(dec.days.filter(d => d.isCurrentMonth)).toHaveLength(31);

    // Test January (month 1)
    const jan = generateCalendarMonth(2025, 1);
    expect(jan.month).toBe(1);
    expect(jan.days.filter(d => d.isCurrentMonth)).toHaveLength(31);
  });

  it('should handle leap year February', () => {
    const feb2024 = generateCalendarMonth(2024, 2);
    expect(feb2024.days.filter(d => d.isCurrentMonth)).toHaveLength(29);

    const feb2025 = generateCalendarMonth(2025, 2);
    expect(feb2025.days.filter(d => d.isCurrentMonth)).toHaveLength(28);
  });
});

describe('generateCalendarMonths', () => {
  it('should generate multiple consecutive months', () => {
    const calendars = generateCalendarMonths(2025, 11, 3);

    expect(calendars).toHaveLength(3);
    expect(calendars[0].year).toBe(2025);
    expect(calendars[0].month).toBe(11);
    expect(calendars[1].year).toBe(2025);
    expect(calendars[1].month).toBe(12);
    expect(calendars[2].year).toBe(2026);
    expect(calendars[2].month).toBe(1);
  });

  it('should handle year boundaries', () => {
    const calendars = generateCalendarMonths(2025, 12, 2);

    expect(calendars[0].year).toBe(2025);
    expect(calendars[0].month).toBe(12);
    expect(calendars[1].year).toBe(2026);
    expect(calendars[1].month).toBe(1);
  });

  it('should work with single month', () => {
    const calendars = generateCalendarMonths(2025, 11, 1);

    expect(calendars).toHaveLength(1);
    expect(calendars[0].year).toBe(2025);
    expect(calendars[0].month).toBe(11);
  });

  it('should work for many months', () => {
    const calendars = generateCalendarMonths(2025, 1, 12);

    expect(calendars).toHaveLength(12);
    expect(calendars[0].month).toBe(1);
    expect(calendars[11].month).toBe(12);
    calendars.forEach(cal => {
      expect(cal.year).toBe(2025);
    });
  });

  it('should work across multiple years', () => {
    const calendars = generateCalendarMonths(2025, 11, 15);

    expect(calendars).toHaveLength(15);
    // Should go from Nov 2025 to Jan 2027
    expect(calendars[0].year).toBe(2025);
    expect(calendars[0].month).toBe(11);
    expect(calendars[14].year).toBe(2027);
    expect(calendars[14].month).toBe(1);
  });
});
