import './Heatmap.css';
import { useEntries } from '../hooks/queries';
import { getStartOffset, getYearDays } from '../utils/dates';
import { getLevel } from '../utils/levels';

const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

/**
 * One calendar year of check-ins as a GitHub-style grid, with month names
 * above and weekday names on the left.
 * Columns are weeks (Sunday first), rows are weekdays.
 *
 * @param {number} year - four-digit year to draw
 * @param {'salah' | 'quran' | 'sadaqah'} mode - what the colors show
 * @param {string} joinDate - local 'YYYY-MM-DD' the user joined
 * @param {(date: string) => void} onSelect - called with a day's date on click
 */
export default function Heatmap({ year, mode, joinDate, onSelect }) {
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
  const monthLabels = [];

  // Blank cells push Jan 1 down to its weekday row.
  for (let i = 0; i < offset; i++) {
    cells.push(<div key={`blank-${i}`} />);
  }

  // One button per day; CSS reads the data- attributes to pick the color.
  // data-joined is set only on the join day: `|| undefined` removes the
  // attribute otherwise, because [data-joined] would also match "false".
  for (let i = 0; i < days.length; i++) {
    const date = days[i];
    const level = getLevel(mode, byDate[date]);

    cells.push(
      <button
        key={date}
        type="button"
        aria-label={date}
        data-date={date}
        data-mode={mode}
        data-level={level}
        data-joined={date === joinDate || undefined}
        onClick={() => onSelect(date)}
      />
    );

    // The 1st of a month puts a label above the week column it falls in.
    // Each column holds 7 cells, so column = (blank cells + day index) / 7, rounded down.
    if (date.endsWith('-01')) {
      monthLabels.push({
        label: MONTH_NAMES[Number(date.slice(5, 7)) - 1],
        column: Math.floor((offset + i) / 7),
      });
    }
  }

  return (
    <div className="heatmap-frame">
      {/* Decorative: every day button already has its own aria-label. */}
      <div className="heatmap-months" aria-hidden="true">
        {monthLabels.map(({ label, column }) => (
          <span key={label} style={{ gridColumn: column + 1 }}>
            {label}
          </span>
        ))}
      </div>

      <div className="heatmap-weekdays" aria-hidden="true">
        <span style={{ gridRow: 2 }}>Mon</span>
        <span style={{ gridRow: 4 }}>Wed</span>
        <span style={{ gridRow: 6 }}>Fri</span>
      </div>

      <div className="heatmap">{cells}</div>
    </div>
  );
}