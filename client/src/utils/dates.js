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

  export function utcTextToLocalDate(text){
    const time = new Date(text.replace(' ', 'T') + 'Z');
    return time.toLocaleDateString('en-CA');
  }