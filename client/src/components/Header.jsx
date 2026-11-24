import UserMenu from './UserMenu';
import ThemeToggle from './ThemeToggle';

/**
 * @param {boolean} isLoggedOut - Shows the theme button instead of the user menu.
 */
export default function Header({ isLoggedOut = false }) {
  return (
    <header>
      <h1>Deenlog</h1>
      <div className="header-actions">
        {isLoggedOut ? <ThemeToggle /> : <UserMenu />}
      </div>
    </header>
  );
}