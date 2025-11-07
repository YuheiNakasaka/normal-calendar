export interface CalendarDay {
  date: number;
  month: number;
  year: number;
  dayOfWeek: number; // 0 = Sunday, 6 = Saturday
  isCurrentMonth: boolean;
  isHoliday: boolean;
  holidayName?: string;
  isSaturday: boolean;
  isSunday: boolean;
}

export interface CalendarMonth {
  year: number;
  month: number;
  monthName: string;
  days: CalendarDay[];
}

export interface UserOptions {
  startYear: number;
  startMonth: number;
  numberOfMonths: number;
  columnsCount: number;
}
