import { useState } from 'react';
import { useSaveCheckin, useEntries } from '../hooks/queries';

// Keys match what the server accepts; labels are what the user sees.
const PRAYERS = [
  { key: 'fajr', label: 'Fajr' },
  { key: 'dhuhr', label: 'Dhuhr' },
  { key: 'asr', label: 'Asr' },
  { key: 'maghrib', label: 'Maghrib' },
  { key: 'isha', label: 'Isha' },
];

// Values are the only ones the server accepts.
const QURAN_OPTIONS = [
  { value: '1page', label: '1 page' },
  { value: '5pages', label: '5 pages' },
  { value: '10pages', label: '10 pages' },
  { value: '1juz', label: '1 juz' },
  { value: 'morethan1juz', label: 'More than 1 juz' },
];

// Same rule: only these values pass server validation.
const SADAQAH_OPTIONS = [
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
];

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

  return (
    <form onSubmit={handleSubmit}>
      <p>{englishDate}</p>
      <p>{hijriDate}</p>

      <fieldset>
        <legend>Salah</legend>
        {PRAYERS.map(({ key, label }) => (
          <label key={key}>
            <input
              type="checkbox"
              checked={salah[key]}
              onChange={() => togglePrayer(key)}
            />
            {label}
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>Quran</legend>
        {QURAN_OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={quran === value}
            onClick={() => setQuran((prev) => (prev === value ? null : value))}
            style={{ fontWeight: quran === value ? 'bold' : 'normal' }} // temporary, until CSS
          >
            {label}
          </button>
        ))}
      </fieldset>

      <fieldset>
        <legend>Sadaqah</legend>
        {SADAQAH_OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={sadaqah === value}
            onClick={() => setSadaqah((prev) => (prev === value ? null : value))}
            style={{ fontWeight: sadaqah === value ? 'bold' : 'normal' }} // temporary, until CSS
          >
            {label}
          </button>
        ))}
      </fieldset>

      <button type="submit" disabled={saveCheckin.isPending}>
        {saveCheckin.isPending ? 'Saving...' : 'Submit'}
      </button>
      <button type="button" onClick={onCancel}>Cancel</button>

      {formError && <p role="alert">{formError}</p>}
      {saveCheckin.isError && <p role="alert">{saveCheckin.error.message}</p>}
      {saveCheckin.isSuccess && <p>Saved</p>}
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