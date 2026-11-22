import { useState } from 'react';
import './HeatmapSection.css';
import Heatmap from './Heatmap';
import HeatmapInfo from './HeatmapInfo';
import ModePicker from './ModePicker';
import { useUiStore } from '../store/uiStore';

/**
 * Owns the selected year and the selected day. One row of controls (mode
 * buttons, then the year arrows) sits above the heatmap, and the legend or
 * the selected day's details sit below it.
 *
 * @param {string} joinDate - local 'YYYY-MM-DD' the user joined
 */
export default function HeatmapSection({ joinDate }) {
  const currentYear = new Date().getFullYear();
  const joinYear = Number(joinDate.slice(0, 4)); // '2026-11-15' -> 2026

  const [year, setYear] = useState(currentYear);

  // null = no day selected.
  const [selectedDate, setSelectedDate] = useState(null);

  // What the heatmap shows. Chosen in ModePicker, saved in the UI store.
  const mode = useUiStore((state) => state.mode);

  // Toggle: clicking the selected day again clears the selection.
  function handleSelect(date) {
    setSelectedDate((prev) => (prev === date ? null : date));
  }

  return (
    <section className="heatmap-section">
      <div className="heatmap-controls">
        <ModePicker />

        <div className="year-nav">
          <button
            type="button"
            aria-label="Previous year"
            disabled={year <= joinYear}
            visibility={year <= joinYear ? 'hidden' : 'visible'}
            onClick={() => setYear((y) => y - 1)}
          >
            ←
          </button>

          <h3>{year}</h3>

          <button
            type="button"
            aria-label="Next year"
            disabled={year >= currentYear}
            onClick={() => setYear((y) => y + 1)}
          >
            →
          </button>
        </div>
      </div>

      <Heatmap
        year={year}
        mode={mode}
        joinDate={joinDate}
        onSelect={handleSelect}
      />

      <HeatmapInfo mode={mode} selectedDate={selectedDate} />
    </section>
  );
}