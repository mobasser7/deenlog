import { useEffect, useRef, useState } from 'react';
import { useMe, useLogout } from '../hooks/queries';
import ThemeToggle from './ThemeToggle';
import EditNameModal from './EditNameModal';
import './UserMenu.css';

/**
 * Name button with a dropdown: the name (opens the edit modal), the theme, and logout.
 * The dropdown closes when the user clicks anywhere outside it.
 */
export default function UserMenu() {
  const { data } = useMe();
  const logout = useLogout();
  const [isOpen, setIsOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  // Points at the wrapper that holds the name button, the dropdown and the edit modal.
  const menuRef = useRef(null);

  // Hooks must come before the early return below.
  useEffect(() => {
    if (!isOpen) return; // nothing to listen for while closed

    function handleOutsideClick(e) {
      if (!menuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isOpen]);

  // Logged out: nothing to show.
  if (!data) return null;

  // The dropdown closes first; the modal is not inside it, so it stays mounted.
  function openEditModal() {
    setIsOpen(false);
    setIsEditOpen(true);
  }

  return (
    <div ref={menuRef} className="user-menu">
      <button type="button" onClick={() => setIsOpen((open) => !open)}>
        {data.displayName}
      </button>

      {isOpen && (
        <div className="user-menu-dropdown">
          <button type="button" onClick={openEditModal}>
            {data.displayName}
          </button>

          <ThemeToggle />

          <button
            type="button"
            className="logout-button"
            onClick={() => logout.mutate()}
            disabled={logout.isPending}
          >
            Logout
          </button>
        </div>
      )}

      <EditNameModal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} />
    </div>
  );
}