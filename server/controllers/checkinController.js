const { saveEntry, deleteEntry } = require('../models/entryModel');

function saveCheckin(req, res) {

  const allowedQuranValues = ["1page", "5pages", "10pages", "1juz", "morethan1juz"];
  const allowedSadaqahValues = ["small", "medium", "large"];
  const prayerNames = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
  const salah = req.body?.salah;

  if (!req.body?.timezone) {
    res.status(400).json({ error: 'Missing timeZone' });
    return;
  }

  if (req.body.quran && !allowedQuranValues.includes(req.body.quran)) {
    res.status(400).json({ error: 'Invalid amount of Quran' });
    return;
  }

  if (req.body?.sadaqah && !allowedSadaqahValues.includes(req.body.sadaqah)) {
    res.status(400).json({ error: 'Invalid amount of Sadaqah' });
    return;
  }
    if (salah !== undefined && salah !== null) {
      if (typeof salah !== 'object') {
        return res.status(400).json({ error: 'Invalid format for salah' });
      }
    
      const hasBadPrayer = prayerNames.some((name) => typeof salah[name] !== 'boolean');
      if (hasBadPrayer) {
        return res.status(400).json({ error: 'Each prayer must be true or false' });
      }
    }

  try {

    const timezone = req.body?.timezone;
    const label = new Date().toLocaleDateString('en-CA', { timeZone: timezone });
    const userID = String(req.userId);
    const anyPrayer = prayerNames.some((name) => salah?.[name] === true )

    if (!req.body?.quran && !req.body?.sadaqah && !anyPrayer) {
      deleteEntry(userID, label);
      res.send('log cleared');
      return;
    }

    saveEntry( userID, label, req.body);
    res.send('log saved');

  } catch {
    res.status(400).json({ error: 'Unknown timeZone' }); 
  }
}

module.exports = { saveCheckin };