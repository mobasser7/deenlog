// Quran option -> level. Brighter green = more read.
const QURAN_LEVELS = {
    '1page': 1,
    '5pages': 2,
    '10pages': 3,
    '1juz': 4,
    morethan1juz: 5,
  };
  
  // Sadaqah option -> level.
  const SADAQAH_LEVELS = {
    small: 1,
    medium: 2,
    large: 3,
  };
  
  export function getLevel(mode, row) {
    // No entry for that day.
    if (!row) return 0;
  
    if (mode === 'salah') {
      // Each prayer column is 0 or 1, so the sum is how many were prayed.
      return row.fajr + row.dhuhr + row.asr + row.maghrib + row.isha;
    }
  
    if (mode === 'quran') {
      // null or an unknown value is not in the table, so it falls back to 0.
      return QURAN_LEVELS[row.quran] ?? 0;
    }
  
    if (mode === 'sadaqah') {
      return SADAQAH_LEVELS[row.sadaqah] ?? 0;
    }
  
    // Unknown mode: show a blank box instead of crashing.
    return 0;
  }