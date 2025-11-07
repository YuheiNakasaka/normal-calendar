import type { CalendarMonth } from '../lib/types';

interface CalendarProps {
  calendar: CalendarMonth;
}

const WEEKDAY_NAMES = ['日', '月', '火', '水', '木', '金', '土'];

export default function Calendar({ calendar }: CalendarProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
      {/* Month/Year Header */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
          {calendar.year}年 {calendar.monthName}
        </h2>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {/* Weekday Headers */}
        {WEEKDAY_NAMES.map((day, index) => {
          let colorClass = 'text-gray-700';
          if (index === 0) {
            colorClass = 'text-red-600';
          } else if (index === 6) {
            colorClass = 'text-cyan-600';
          }

          return (
            <div
              key={index}
              className={`text-center text-sm font-bold py-3 ${colorClass}`}
            >
              {day}
            </div>
          );
        })}

        {/* Calendar Days */}
        {calendar.days.map((day, index) => {
          const isSunday = day.dayOfWeek === 0;
          const isSaturday = day.dayOfWeek === 6;
          const isNationalHoliday = day.isHoliday && !isSunday && !isSaturday;

          let bgClass = 'bg-white hover:bg-gray-50';
          let textClass = 'text-gray-900';
          let borderClass = 'border-gray-200';

          if (!day.isCurrentMonth) {
            textClass = 'text-gray-300';
            bgClass = 'bg-gray-50';
            borderClass = 'border-gray-100';
          } else if (isNationalHoliday || isSunday) {
            bgClass = 'bg-red-100 hover:bg-red-200';
            textClass = 'text-red-700 font-semibold';
            borderClass = 'border-red-300';
          } else if (isSaturday) {
            bgClass = 'bg-cyan-100 hover:bg-cyan-200';
            textClass = 'text-cyan-700 font-semibold';
            borderClass = 'border-cyan-300';
          }

          return (
            <div
              key={index}
              className={`
                text-center py-3 rounded-lg border
                ${bgClass} ${textClass} ${borderClass}
                transition-all duration-200
                hover:scale-105 hover:shadow-md
                cursor-default
                min-h-[48px] flex items-center justify-center
              `}
            >
              <div className="text-base font-medium">{day.date}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
