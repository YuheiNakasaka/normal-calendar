import * as JapaneseHolidays from 'japanese-holidays';

export interface HolidayInfo {
  isHoliday: boolean;
  name?: string;
}

/**
 * Check if a given date is a Japanese national holiday
 */
export function isNationalHoliday(year: number, month: number, date: number): HolidayInfo {
  // japanese-holidays expects month as 1-12, which matches our input
  const holiday = JapaneseHolidays.isHoliday(new Date(year, month - 1, date));

  if (holiday) {
    return {
      isHoliday: true,
      name: holiday,
    };
  }

  return {
    isHoliday: false,
  };
}

/**
 * Check if a date is Saturday
 */
export function isSaturday(dayOfWeek: number): boolean {
  return dayOfWeek === 6;
}

/**
 * Check if a date is Sunday
 */
export function isSunday(dayOfWeek: number): boolean {
  return dayOfWeek === 0;
}

/**
 * Check if a date should be marked as a holiday (national holiday, Saturday, or Sunday)
 */
export function isHoliday(year: number, month: number, date: number, dayOfWeek: number): HolidayInfo {
  // Check national holiday first
  const nationalHoliday = isNationalHoliday(year, month, date);
  if (nationalHoliday.isHoliday) {
    return nationalHoliday;
  }

  // Check weekend
  if (isSaturday(dayOfWeek)) {
    return {
      isHoliday: true,
      name: '土曜日',
    };
  }

  if (isSunday(dayOfWeek)) {
    return {
      isHoliday: true,
      name: '日曜日',
    };
  }

  return {
    isHoliday: false,
  };
}
