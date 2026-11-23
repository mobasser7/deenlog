import UserMenu from './UserMenu';

export default function Header() {
  return (
    <header>
      <h1>Deenlog</h1>
      <div className="header-actions">
        <UserMenu />
      </div>
    </header>
  );
}