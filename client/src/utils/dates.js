/**
 * Every day of one calendar year, oldest first, as 'YYYY-MM-DD' strings.
 * Uses the browser's local timezone, the same one the server uses for check-ins.
 */
export function getYearDays(year) {
    const days = [];
    const d = new Date(year, 0, 1); // Jan 1 (months start at 0)
  
    // Stop when setDate rolls over into the next year.
    while (d.getFullYear() === year) {
      days.push(d.toLocaleDateString('en-CA')); // en-CA formats as YYYY-MM-DD
      d.setDate(d.getDate() + 1); // move the same date forward one day
    }
  
    return days;
  }
  
  /**
   * Number of blank cells before Jan 1 so it lands on its weekday row.
   * Weeks start on Sunday: 0 = Sunday ... 6 = Saturday.
   */
  export function getStartOffset(year) {
    return new Date(year, 0, 1).getDay();
  }
  
  /**
   * Converts a UTC timestamp from SQLite ('2026-11-15 23:35:15') to the
   * user's local calendar day ('2026-11-15').
   * SQLite stores no timezone marker, so we add 'T' and 'Z' to mark it as UTC.
   */
  export function utcTextToLocalDate(text) {
    const moment = new Date(text.replace(' ', 'T') + 'Z');
    return moment.toLocaleDateString('en-CA');
  }
  
  /**
   * One day as two labels: the English date and the Hijri date.
   * Builds the Date from its parts, because new Date('YYYY-MM-DD') is read
   * as UTC and shows the previous day in timezones behind UTC.
   *
   * @param {string} dateKey - local 'YYYY-MM-DD'
   * @returns {{ english: string, hijri: string }}
   *   e.g. { english: 'November 20, 2026', hijri: 'Jumada I 9, 1448 AH' }
   */
  export function formatDayLabels(dateKey) {
    const [year, month, day] = dateKey.split('-').map(Number);
    const date = new Date(year, month - 1, day); // local midnight; month is 0-based
  
    const options = { month: 'long', day: 'numeric', year: 'numeric' };
  
    return {
      english: date.toLocaleDateString('en-US', options),
      hijri: date.toLocaleDateString('en-US-u-ca-islamic-umalqura', options),
    };
  }