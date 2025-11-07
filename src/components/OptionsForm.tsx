import type { UserOptions } from '../lib/types';

interface OptionsFormProps {
  options: UserOptions;
  onChange: (options: UserOptions) => void;
}

export default function OptionsForm({ options, onChange }: OptionsFormProps) {
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;

  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const year = parseInt(e.target.value);
    if (!isNaN(year)) {
      onChange({ ...options, startYear: year });
    }
  };

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...options, startMonth: parseInt(e.target.value) });
  };

  const handleNumberOfMonthsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const num = parseInt(e.target.value);
    if (!isNaN(num) && num > 0 && num <= 24) {
      onChange({ ...options, numberOfMonths: num });
    }
  };

  const handleColumnsChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...options, columnsCount: parseInt(e.target.value) });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
      <h3 className="text-xl font-bold text-gray-900 mb-6">表示設定</h3>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Start Year */}
        <div>
          <label htmlFor="startYear" className="block text-sm font-semibold text-gray-700 mb-3">
            開始年
          </label>
          <input
            id="startYear"
            type="number"
            value={options.startYear}
            onChange={handleYearChange}
            min={1900}
            max={2100}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 font-medium"
          />
        </div>

        {/* Start Month */}
        <div>
          <label htmlFor="startMonth" className="block text-sm font-semibold text-gray-700 mb-3">
            開始月
          </label>
          <select
            id="startMonth"
            value={options.startMonth}
            onChange={handleMonthChange}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 font-medium"
          >
            {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
              <option key={month} value={month}>
                {month}月
              </option>
            ))}
          </select>
        </div>

        {/* Number of Months */}
        <div>
          <label htmlFor="numberOfMonths" className="block text-sm font-semibold text-gray-700 mb-3">
            表示月数
          </label>
          <input
            id="numberOfMonths"
            type="number"
            value={options.numberOfMonths}
            onChange={handleNumberOfMonthsChange}
            min={1}
            max={24}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 font-medium"
          />
        </div>

        {/* Columns Count */}
        <div>
          <label htmlFor="columnsCount" className="block text-sm font-semibold text-gray-700 mb-3">
            列数
          </label>
          <select
            id="columnsCount"
            value={options.columnsCount}
            onChange={handleColumnsChange}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 font-medium"
          >
            {[1, 2, 3, 4, 5, 6].map((cols) => (
              <option key={cols} value={cols}>
                {cols}列
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick Preset Buttons */}
      <div className="mt-8 pt-6 border-t-2 border-gray-100">
        <div className="text-sm font-semibold text-gray-700 mb-4">クイック設定</div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onChange({ startYear: currentYear, startMonth: currentMonth, numberOfMonths: 1, columnsCount: 1 })}
            className="px-5 py-2.5 text-sm font-medium bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
          >
            今月
          </button>
          <button
            onClick={() => onChange({ startYear: currentYear, startMonth: currentMonth, numberOfMonths: 3, columnsCount: 3 })}
            className="px-5 py-2.5 text-sm font-medium bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
          >
            今月から3ヶ月
          </button>
          <button
            onClick={() => onChange({ startYear: currentYear, startMonth: 1, numberOfMonths: 12, columnsCount: 4 })}
            className="px-5 py-2.5 text-sm font-medium bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
          >
            今年1年間
          </button>
          <button
            onClick={() => onChange({ startYear: currentYear, startMonth: currentMonth, numberOfMonths: 6, columnsCount: 3 })}
            className="px-5 py-2.5 text-sm font-medium bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
          >
            今月から6ヶ月
          </button>
        </div>
      </div>
    </div>
  );
}
