import { useState } from 'react';
import { useSaveCheckin, useEntries } from '../hooks/queries';
import { PRAYERS, QURAN_OPTIONS, SADAQAH_OPTIONS } from '../constants';
import './Checkin.css';

/**
 * Daily check-in form. Content only: the parent decides if it is shown
 * in a modal, and gives us onCancel to close it.
 */
function CheckinFields({ entry, onCancel }) {
  const saveCheckin = useSaveCheckin();

  // One flag per prayer, prefilled from today's saved entry (1/0 -> true/false).
  const [salah, setSalah] = useState({
    fajr: Boolean(entry?.fajr),
    dhuhr: Boolean(entry?.dhuhr),
    asr: Boolean(entry?.asr),
    maghrib: Boolean(entry?.maghrib),
    isha: Boolean(entry?.isha),
  });

  // The chosen value, or null when nothing is chosen. Clicking the chosen
  // button again sets it back to null.
  const [quran, setQuran] = useState(entry?.quran || null);
  const [sadaqah, setSadaqah] = useState(entry?.sadaqah || null);

  // Our own validation message; the server's errors come from saveCheckin.error.
  const [formError, setFormError] = useState('');

  // Browser's local date, so it matches the timezone the server uses.
  const today = new Date();

  const englishDate = today.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  // "-u-ca-..." picks the calendar; "en-US" keeps the month names in English.
  const hijriDate = today.toLocaleDateString('en-US-u-ca-islamic-umalqura', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  // Flips one prayer. Starts from the latest state and copies it first.
  function togglePrayer(key) {
    setSalah((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Block an empty check-in before it reaches the server.
    const hasSalah = Object.values(salah).some(Boolean);
    if (!hasSalah && !quran && !sadaqah) {
      setFormError('Choose at least one act of deen to submit.');
      return;
    }
    setFormError('');

    // Empty choices become undefined, so JSON drops them.
    const payload = {
      salah,
      quran: quran || undefined,
      sadaqah: sadaqah || undefined,
    };

    saveCheckin.mutate(payload);
  }

  // One message at a time: our validation first, then the server's error, then success.
  let message = '';
  if (formError) {
    message = formError;
  } else if (saveCheckin.isError) {
    message = saveCheckin.error.message;
  } else if (saveCheckin.isSuccess) {
    message = 'Saved';
  }

  return (
    <form className="checkin-form" onSubmit={handleSubmit}>
      <div className="date-row">
        <p>{englishDate}</p>
        <p>{hijriDate}</p>
      </div>

      <fieldset>
        <legend>Salah</legend>
        <div className="option-row">
          {PRAYERS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              aria-pressed={salah[key]}
              onClick={() => togglePrayer(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Quran</legend>
        <div className="option-row">
          {QURAN_OPTIONS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={quran === value}
              onClick={() => setQuran((prev) => (prev === value ? null : value))}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Sadaqah</legend>
        <div className="option-row">
          {SADAQAH_OPTIONS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={sadaqah === value}
              onClick={() => setSadaqah((prev) => (prev === value ? null : value))}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="form-actions">
        <button type="submit" disabled={saveCheckin.isPending}>
          {saveCheckin.isPending ? 'Saving...' : 'Submit'}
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

/**
 * Loads today's saved entry first, then draws the fields. The fields only
 * read their starting values once, so they must wait for the data.
 */
export default function CheckinForm({ onCancel }) {
  const { data, isPending } = useEntries();
  if (isPending) return <p>Loading...</p>;

  const todayKey = new Date().toLocaleDateString('en-CA');
  const todayRow = data?.find((row) => row.entry_date === todayKey);

  return <CheckinFields entry={todayRow} onCancel={onCancel} />;
}