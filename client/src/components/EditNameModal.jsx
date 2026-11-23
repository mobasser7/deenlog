import { useEffect, useRef, useState } from 'react';
import { useMe, useUpdateName } from '../hooks/queries';
import ModalHeader from './ModalHeader';
import './EditName.css';

/**
 * Modal to edit the display name. The parent owns `isOpen`; this component
 * copies it onto the native <dialog>. The form is mounted only while the
 * dialog is open, so every opening starts fresh.
 */

export default function EditNameModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);

  // The open checks matter: showModal() on an open dialog throws.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    // onClose also fires on Esc, so the parent's state stays in sync.
    <dialog ref={dialogRef} onClose={onClose}>
      <ModalHeader title="Edit name" onClose={onClose} />
      {isOpen && <EditNameForm onCancel={onClose} />}
    </dialog>
  );
}

function EditNameForm({ onCancel }) {
  const { data } = useMe();
  const updateName = useUpdateName();

  // Starts as the current name; the user edits a copy.
  const [name, setName] = useState(data?.displayName ?? '');

  function handleChange(e) {
    setName(e.target.value);
    // Clears an old "Saved" or error text as soon as the user types again.
    if (!updateName.isIdle) updateName.reset();
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();

    // Nothing changed, so there is nothing to send.
    if (trimmed === data?.displayName) {
      onCancel();
      return;
    }

    updateName.mutate(trimmed);
  }

  // One message at a time. The server checks the length rules and says what is wrong.
  let message = '';
  if (updateName.isError) {
    message = updateName.error.message;
  } else if (updateName.isSuccess) {
    message = 'Saved';
  }

  
  return (
    <form className="name-form" onSubmit={handleSubmit}>
      <input
        type="text"
        aria-label="Display name"
        placeholder="Your name"
        value={name}
        maxLength={40}
        autoComplete="off"
        autoFocus
        onChange={handleChange}
      />

      <div className="form-actions">
        <button type="submit" disabled={updateName.isPending}>
          {updateName.isPending ? 'Saving...' : 'Save'}
        </button>
        <button type="button" className="cancel-button" onClick={onCancel}>
          Cancel
        </button>
      </div>

      {/* Always in the layout, so the form does not resize when a message appears. */}
      <p className="form-message" aria-live="polite">
        {message}
      </p>
    </form>
  );
}