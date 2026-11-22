import { useEffect, useRef, useState } from 'react';
import { useMe, useLogout } from '../hooks/queries';

/**
 * Name button with a dropdown. Closes when the user clicks anywhere outside it.
 */
export default function UserMenu() {
  const { data } = useMe();
  const logout = useLogout();
  const [isOpen, setIsOpen] = useState(false);

  // Points at the wrapper that holds both the name button and the dropdown.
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

  return (
    <div ref={menuRef} className="user-menu">
      <button type="button" onClick={() => setIsOpen((open) => !open)}>
        {data.displayName}
      </button>

      {isOpen && (
        <div className="user-menu-dropdown">
          <button
            type="button"
            onClick={() => logout.mutate()}
            disabled={logout.isPending}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}