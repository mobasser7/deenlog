import './Heatmap.css';
import { useEntries } from '../hooks/queries';
import { getStartOffset, getYearDays } from '../utils/dates';
import { getLevel } from '../utils/levels';

/**
 * One calendar year of check-ins as a GitHub-style grid.
 * Columns are weeks (Sunday first), rows are weekdays.
 *
 * @param {number} year - four-digit year to draw
 * @param {'salah' | 'quran' | 'sadaqah'} mode - what the colors show
 * @param {string} joinDate - local 'YYYY-MM-DD' the user joined
 */
export default function Heatmap({ year, mode, joinDate }) {
  const { data, isPending } = useEntries();

  if (isPending) return <p>Loading...</p>;

  // Index every saved day by its date, so each day can be found without searching.
  const byDate = {};
  for (const row of data ?? []) {
    byDate[row.entry_date] = row;
  }

  const days = getYearDays(year);
  const offset = getStartOffset(year);

  const cells = [];

  // Blank cells push Jan 1 down to its weekday row.
  for (let i = 0; i < offset; i++) {
    cells.push(<div key={`blank-${i}`} />);
  }

  // One cell per day; CSS reads the data- attributes to pick the color.
  // data-joined is set only on the join day: `|| undefined` removes the
  // attribute otherwise, because [data-joined] would also match "false".
  for (const date of days) {
    const level = getLevel(mode, byDate[date]);
    cells.push(
      <div
        key={date}
        data-date={date}
        data-mode={mode}
        data-level={level}
        data-joined={date === joinDate || undefined}
      />
    );
  }

  return <div className="heatmap">{cells}</div>;
}