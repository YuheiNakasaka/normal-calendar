import { useState } from 'react';
import type { UserOptions } from './lib/types';
import { generateCalendarMonths } from './lib/calendar';
import Header from './components/Header';
import Footer from './components/Footer';
import OptionsForm from './components/OptionsForm';
import CalendarGrid from './components/CalendarGrid';

function App() {
  const currentDate = new Date();
  const [options, setOptions] = useState<UserOptions>({
    startYear: currentDate.getFullYear(),
    startMonth: currentDate.getMonth() + 1,
    numberOfMonths: 3,
    columnsCount: 3,
  });

  const calendars = generateCalendarMonths(
    options.startYear,
    options.startMonth,
    options.numberOfMonths
  );

  return (
    <div className="min-h-screen flex flex-col bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header />

      <main className="flex-1 py-12 px-4">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Calendar Grid */}
          <CalendarGrid calendars={calendars} columns={options.columnsCount} />

          {/* Options Form */}
          <OptionsForm options={options} onChange={setOptions} />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
