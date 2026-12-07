import { useEntries } from '../hooks/queries';
import { formatDayLabels } from '../utils/dates';
import { PRAYERS, QURAN_OPTIONS, SADAQAH_OPTIONS } from '../constants';

// Labels in level order: the position in each list is the level (0 = blank box).
const LEGEND_LABELS = {
  salah: ['None', '1 prayer', '2 prayers', '3 prayers', '4 prayers', '5 prayers'],
  quran: ['None', '1 page', '5 pages', '10 pages', '1 juz', 'More than 1 juz'],
  sadaqah: ['None', 'Small', 'Medium', 'Large'],
};

/**
 * Rows under the heatmap. Shows the legend, or the selected day's
 * details when a day is selected.
 *
 * @param {'salah' | 'quran' | 'sadaqah'} mode - which legend to show
 * @param {string | null} selectedDate - local 'YYYY-MM-DD', or null
 */
export default function HeatmapInfo({ mode, selectedDate }) {
  // Hooks go before any early return.
  const { data } = useEntries();

  // Selected look: a group with the dates, then a group with the acts.
  if (selectedDate) {
    const { english, hijri } = formatDayLabels(selectedDate);
    const row = data?.find((r) => r.entry_date === selectedDate);

    // One text per act that was done that day. Acts with no data get no row.
    const lines = [];

    const prayed = PRAYERS.filter(({ key }) => row?.[key]).map(({ label }) => label);
    if (prayed.length > 0) {
      lines.push(`Salah: ${prayed.join(', ')}`);
    }

    if (row?.quran) {
      const label = QURAN_OPTIONS.find((o) => o.value === row.quran)?.label;
      lines.push(`Quran: ${label}`);
    }

    if (row?.sadaqah) {
      const label = SADAQAH_OPTIONS.find((o) => o.value === row.sadaqah)?.label;
      lines.push(`Sadaqah: ${label}`);
    }

    return (
      <div className="heatmap-info">
        <div className="info-group">
          <p>Selected date</p>
          <p>{english}</p>
          <p>{hijri}</p>
        </div>

        <div className="info-group">
          {lines.length > 0
            ? lines.map((line) => <p key={line}>{line}</p>)
            : <p>No logs were added</p>}
        </div>
      </div>
    );
  }

  // Legend look: swatches use the same data- attributes as the heatmap boxes,
  // so CSS gives them the same colors. "Joined" sits on its own row below.
  return (
    <div className="heatmap-info">
      <p>Legend</p>

      <div className="legend-items">
        {LEGEND_LABELS[mode].map((label, level) => (
          <span key={label} className="legend-item">
            <span className="swatch" data-mode={mode} data-level={level} />
            {label}
          </span>
        ))}
      </div>

      <div className="legend-items">
        <span className="legend-item">
          <span className="swatch" data-mode={mode} data-joined="true" />
          Joined
        </span>
      </div>
    </div>
  );
}
