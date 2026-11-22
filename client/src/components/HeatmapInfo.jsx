import { useEntries } from '../hooks/queries';
import { formatDayLabel } from '../utils/dates';
import { PRAYERS, QURAN_OPTIONS, SADAQAH_OPTIONS } from '../constants';

// Labels in level order: the position in each list is the level (0 = blank box).
const LEGEND_LABELS = {
  salah: ['None', '1 prayer', '2 prayers', '3 prayers', '4 prayers', '5 prayers'],
  quran: ['None', '1 page', '5 pages', '10 pages', '1 juz', 'More than 1 juz'],
  sadaqah: ['None', 'Small', 'Medium', 'Large'],
};

/**
 * Two rows under the heatmap. Shows the legend, or the selected day's
 * details when a day is selected.
 *
 * @param {'salah' | 'quran' | 'sadaqah'} mode - which legend to show
 * @param {string | null} selectedDate - local 'YYYY-MM-DD', or null
 */
export default function HeatmapInfo({ mode, selectedDate }) {
  // Hooks go before any early return.
  const { data } = useEntries();

  // Selected look: the date on row 1, the day's acts on row 2.
  if (selectedDate) {
    const row = data?.find((r) => r.entry_date === selectedDate);

    // Only list what was actually done that day.
    const parts = [];

    const prayed = PRAYERS.filter(({ key }) => row?.[key]).map(({ label }) => label);
    if (prayed.length > 0) {
      parts.push(`Salah: ${prayed.join(', ')}`);
    }

    if (row?.quran) {
      const label = QURAN_OPTIONS.find((o) => o.value === row.quran)?.label;
      parts.push(`Quran: ${label}`);
    }

    if (row?.sadaqah) {
      const label = SADAQAH_OPTIONS.find((o) => o.value === row.sadaqah)?.label;
      parts.push(`Sadaqah: ${label}`);
    }

    return (
      <div>
        <p>Selected date: {formatDayLabel(selectedDate)}</p>
        <p>{parts.length > 0 ? parts.join('; ') : 'No check-in'}</p>
      </div>
    );
  }

  // Legend look: swatches use the same data- attributes as the heatmap boxes,
  // so CSS gives them the same colors.
  return (
    <div>
      <p>Legend</p>
      <div className="legend-items">
        {LEGEND_LABELS[mode].map((label, level) => (
          <span key={label} className="legend-item">
            <span className="swatch" data-mode={mode} data-level={level} />
            {label}
          </span>
        ))}

        <span className="legend-item">
          <span className="swatch" data-mode={mode} data-joined="true" />
          Joined
        </span>
      </div>
    </div>
  );
}