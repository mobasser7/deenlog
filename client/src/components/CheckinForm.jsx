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

// Values are the only ones the server accepts. '' means "None".
const QURAN_OPTIONS = [
  { value: '', label: 'None' },
  { value: '1page', label: '1 page' },
  { value: '5pages', label: '5 pages' },
  { value: '10pages', label: '10 pages' },
  { value: '1juz', label: '1 juz' },
  { value: 'morethan1juz', label: 'More than 1 juz' },
];

// Same rule: only these values pass server validation.
const SADAQAH_OPTIONS = [
  { value: '', label: 'None' },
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

  // One flag per prayer, all unchecked at the start.
  const [salah, setSalah] = useState({
    fajr: Boolean(entry?.fajr),
    dhuhr: Boolean(entry?.dhuhr),
    asr: Boolean(entry?.asr),
    maghrib: Boolean(entry?.maghrib),
    isha: Boolean(entry?.isha),
  });

  // null = not answered yet (no radio selected), '' = the user chose None.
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
    const entry = {
      salah,
      quran: quran || undefined,
      sadaqah: sadaqah || undefined,
    };

    saveCheckin.mutate(entry);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Today's Log</h2>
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
          <label key={value}>
            <input
              type="radio"
              name="quran"
              value={value}
              checked={quran === value}
              onChange={(e) => setQuran(e.target.value)}
            />
            {label}
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>Sadaqah</legend>
        {SADAQAH_OPTIONS.map(({ value, label }) => (
          <label key={value}>
            <input
              type="radio"
              name="sadaqah"
              value={value}
              checked={sadaqah === value}
              onChange={(e) => setSadaqah(e.target.value)}
            />
            {label}
          </label>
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

export default function CheckinForm({ onCancel }){

    const { data, isPending } = useEntries();
    if (isPending) return <p>Loading...</p>;
    const todayKey = new Date().toLocaleDateString('en-CA');
    const todayRow = data?.find((row) => row.entry_date === todayKey);
    return <CheckinFields entry={todayRow} onCancel={onCancel} />;

}