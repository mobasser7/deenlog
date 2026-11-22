import { useState, useRef } from 'react';
import CheckinForm from './CheckinForm';
import ModalHeader from './ModalHeader';

/**
 * Button plus a native <dialog>. The form is mounted only while the dialog
 * is open, so it starts fresh (and re-reads today's entry) on every open.
 */
export default function CheckinModal() {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef(null);

  // Mount the form first, then show the dialog.
  function openModal() {
    setIsOpen(true);
    dialogRef.current.showModal();
  }

  // Shared by the header's close button and the form's Cancel button.
  function closeModal() {
    dialogRef.current.close();
  }

  return (
    <>
      <button type="button" onClick={openModal}>Add today's log</button>

      {/* onClose fires for close(), Esc, and any other way of closing. */}
      <dialog ref={dialogRef} onClose={() => setIsOpen(false)}>
        <ModalHeader title="Today's Log" onClose={closeModal} />
        {isOpen && <CheckinForm onCancel={closeModal} />}
      </dialog>
    </>
  );
}