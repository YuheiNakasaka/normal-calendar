import { describe, it, expect } from 'vitest';
import {
  isNationalHoliday,
  isSaturday,
  isSunday,
  isHoliday
} from '../lib/holidays';

describe('isSaturday', () => {
  it('should return true for Saturday (6)', () => {
    expect(isSaturday(6)).toBe(true);
  });

  it('should return false for other days', () => {
    expect(isSaturday(0)).toBe(false); // Sunday
    expect(isSaturday(1)).toBe(false); // Monday
    expect(isSaturday(2)).toBe(false); // Tuesday
    expect(isSaturday(3)).toBe(false); // Wednesday
    expect(isSaturday(4)).toBe(false); // Thursday
    expect(isSaturday(5)).toBe(false); // Friday
  });
});

describe('isSunday', () => {
  it('should return true for Sunday (0)', () => {
    expect(isSunday(0)).toBe(true);
  });

  it('should return false for other days', () => {
    expect(isSunday(1)).toBe(false); // Monday
    expect(isSunday(2)).toBe(false); // Tuesday
    expect(isSunday(3)).toBe(false); // Wednesday
    expect(isSunday(4)).toBe(false); // Thursday
    expect(isSunday(5)).toBe(false); // Friday
    expect(isSunday(6)).toBe(false); // Saturday
  });
});

describe('isNationalHoliday', () => {
  it('should detect New Year\'s Day', () => {
    const result = isNationalHoliday(2025, 1, 1);
    expect(result.isHoliday).toBe(true);
    expect(result.name).toBeDefined();
  });

  it('should detect Culture Day (November 3)', () => {
    const result = isNationalHoliday(2025, 11, 3);
    expect(result.isHoliday).toBe(true);
    expect(result.name).toBeDefined();
  });

  it('should detect Labor Thanksgiving Day (November 23)', () => {
    const result = isNationalHoliday(2025, 11, 23);
    expect(result.isHoliday).toBe(true);
    expect(result.name).toBeDefined();
  });

  it('should return false for regular days', () => {
    // November 10, 2025 is a regular Monday
    const result = isNationalHoliday(2025, 11, 10);
    expect(result.isHoliday).toBe(false);
    expect(result.name).toBeUndefined();
  });

  it('should work for past years', () => {
    const result = isNationalHoliday(2020, 1, 1);
    expect(result.isHoliday).toBe(true);
  });

  it('should work for future years', () => {
    const result = isNationalHoliday(2030, 1, 1);
    expect(result.isHoliday).toBe(true);
  });
});

describe('isHoliday', () => {
  it('should detect national holidays', () => {
    // November 3, 2025 (Culture Day) is a Monday (1)
    const result = isHoliday(2025, 11, 3, 1);
    expect(result.isHoliday).toBe(true);
  });

  it('should detect Saturdays', () => {
    // November 1, 2025 is a Saturday
    const result = isHoliday(2025, 11, 1, 6);
    expect(result.isHoliday).toBe(true);
    expect(result.name).toBe('土曜日');
  });

  it('should detect Sundays', () => {
    // November 2, 2025 is a Sunday
    const result = isHoliday(2025, 11, 2, 0);
    expect(result.isHoliday).toBe(true);
    expect(result.name).toBe('日曜日');
  });

  it('should return false for regular weekdays', () => {
    // November 4, 2025 is a regular Tuesday
    const result = isHoliday(2025, 11, 4, 2);
    expect(result.isHoliday).toBe(false);
    expect(result.name).toBeUndefined();
  });

  it('should prioritize national holidays over weekend detection', () => {
    // If a national holiday falls on a weekend, it should return the national holiday name
    // January 1, 2023 was a Sunday
    const result = isHoliday(2023, 1, 1, 0);
    expect(result.isHoliday).toBe(true);
    // Should return the national holiday name, not 'Sunday'
    expect(result.name).not.toBe('日曜日');
  });
});
