import { useState } from 'react';
import './HeatmapSection.css';
import Heatmap from './Heatmap';

/**
 * Owns the selected year. The arrows sit next to the year number and let
 * the user go from the year they joined up to the current year.
 *
 * @param {string} joinDate - local 'YYYY-MM-DD' the user joined
 */
export default function HeatmapSection({ joinDate }) {
  const currentYear = new Date().getFullYear();
  const joinYear = Number(joinDate.slice(0, 4)); // '2026-11-15' -> 2026

  const [year, setYear] = useState(currentYear);

  return (
    <section className="heatmap-section">
      <div className="year-nav">
        <button
          type="button"
          aria-label="Previous year"
          disabled={year <= joinYear}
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

      <Heatmap year={year} mode="salah" joinDate={joinDate} />
    </section>
  );
}