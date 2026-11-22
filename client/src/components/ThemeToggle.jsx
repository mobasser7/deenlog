import { useUiStore } from '../store/uiStore';

/**
 * Shows the current theme ("Dark" or "Light"); clicking switches to the other one.
 * Dark is the default, so anything other than 'light' counts as dark.
 */
export default function ThemeToggle() {
  const theme = useUiStore((state) => state.theme);
  const setTheme = useUiStore((state) => state.setTheme);

  const isDark = theme !== 'light';

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={`Theme: ${isDark ? 'dark' : 'light'}. Switch to ${isDark ? 'light' : 'dark'}.`}
    >
      {isDark ? 'Dark' : 'Light'}
    </button>
  );
}