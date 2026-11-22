import UserMenu from './UserMenu';

export default function Header() {
  return (
    <header>
      <h1>Deenlog</h1>

      {/* Right side of the header: the theme toggle will join the menu here. */}
      <div className="header-actions">
        <UserMenu />
      </div>
    </header>
  );
}