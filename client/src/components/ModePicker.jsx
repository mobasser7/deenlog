import { useUiStore } from '../store/uiStore';

// Order here is the order of the buttons in the row.
const MODES = [
  { value: 'salah', label: 'Salah' },
  { value: 'quran', label: 'Quran' },
  { value: 'sadaqah', label: 'Sadaqah' },
];

/**
 * Buttons that choose what the heatmap shows. One mode is always on.
 * The choice lives in the UI store, so other components can read it.
 */
export default function ModePicker() {
  // One selector per value: the component redraws only when that value changes.
  const mode = useUiStore((state) => state.mode);
  const setMode = useUiStore((state) => state.setMode);

  return (
    <div className="mode-picker">
      {MODES.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          aria-pressed={mode === value}
          onClick={() => setMode(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}