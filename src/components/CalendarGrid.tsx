import type { CalendarMonth } from '../lib/types';
import Calendar from './Calendar';

interface CalendarGridProps {
  calendars: CalendarMonth[];
  columns: number;
}

export default function CalendarGrid({ calendars, columns }: CalendarGridProps) {
  return (
    <div
      className="grid gap-6"
      style={{
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`
      }}
    >
      {calendars.map((calendar, index) => (
        <Calendar key={`${calendar.year}-${calendar.month}-${index}`} calendar={calendar} />
      ))}
    </div>
  );
}
