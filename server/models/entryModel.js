const db = require('../db');

const upsertEntry = db.prepare(`
  INSERT INTO entries (user_id, entry_date, fajr, dhuhr, asr, maghrib, isha, quran, sadaqah)
  VALUES (@userId, @date, @fajr, @dhuhr, @asr, @maghrib, @isha, @quran, @sadaqah)
  ON CONFLICT (user_id, entry_date) DO UPDATE SET
    fajr = excluded.fajr,
    dhuhr = excluded.dhuhr,
    asr = excluded.asr,
    maghrib = excluded.maghrib,
    isha = excluded.isha,
    quran = excluded.quran,
    sadaqah = excluded.sadaqah
`);

function saveEntry(userId, date, data) {
  upsertEntry.run({
    userId,
    date,
    fajr: data.salah?.fajr ? 1 : 0,
    dhuhr: data.salah?.dhuhr ? 1 : 0,
    asr: data.salah?.asr ? 1 : 0,
    maghrib: data.salah?.maghrib ? 1 : 0,
    isha: data.salah?.isha ? 1 : 0,
    quran: data.quran ?? null,
    sadaqah: data.sadaqah ?? null,
  });
}

const getEntries = db.prepare('SELECT * FROM entries WHERE user_id = ? ORDER BY entry_date DESC');

function listEntries(ownerId) {
  return getEntries.all(ownerId);
}

const deleteEntryPrep = db.prepare('DELETE FROM entries WHERE user_id = ? AND entry_date = ?');
const deleteEntry = (ownerId, date) => {deleteEntryPrep.run(ownerId, date);};

module.exports = { saveEntry, listEntries, deleteEntry };