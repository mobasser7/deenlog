import ThemeToggle from './ThemeToggle';
import UserMenu from './UserMenu';

export default function Header() {
  return (
    <header>
      <h1>Deenlog</h1>

      {/* Right side of the header: theme toggle, then the user menu. */}
      <div className="header-actions">
        <ThemeToggle />
        <UserMenu />
      </div>
    </header>
  );
}