/**
 * One-time helper: fills a demo account with a year of believable check-ins.
 * Only touches the user whose email is given. Safe to re-run: it clears that
 * user's entries first.
 *
 * Usage (from the server folder):
 *   node --env-file=.env scripts/seedDemo.js demo@example.com
 */
const db = require('../db');
const { saveEntry } = require('../models/entryModel');

const email = process.argv[2];
if (!email) {
  console.error('Usage: node scripts/seedDemo.js <email>');
  process.exit(1);
}

const user = db.prepare('SELECT * FROM users WHERE lower(email) = lower(?)').get(email);
if (!user) {
  console.error(`No user found with email ${email}`);
  process.exit(1);
}

// Small seeded random generator, so every run produces the same demo year.
function makeRandom(seed) {
  let a = seed;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const random = makeRandom(20261207);

// Picks one value from [[value, weight], ...] using the random generator.
function pickWeighted(options) {
  const total = options.reduce((sum, [, weight]) => sum + weight, 0);
  let roll = random() * total;
  for (const [value, weight] of options) {
    roll -= weight;
    if (roll < 0) return value;
  }
  return options[options.length - 1][0];
}

const QURAN = [['1page', 35], ['5pages', 30], ['10pages', 20], ['1juz', 10], ['morethan1juz', 5]];
const SADAQAH = [['small', 60], ['medium', 30], ['large', 10]];

// Chance that each prayer was prayed on a normal day (Fajr is the hardest).
const PRAYER_CHANCE = { fajr: 0.6, dhuhr: 0.9, asr: 0.88, maghrib: 0.95, isha: 0.85 };

// Date helpers work in UTC so daylight saving never skips or repeats a day.
const DAY_MS = 24 * 60 * 60 * 1000;
const toText = (ms) => new Date(ms).toISOString().slice(0, 10);

const year = new Date().getUTCFullYear();
const startMs = Date.UTC(year, 0, 1);
const endMs = Date.now() - DAY_MS; // yesterday, so today stays free for a live check-in
const totalDays = Math.floor((endMs - startMs) / DAY_MS) + 1;

// Three quiet stretches (5 to 9 days each) where nothing was logged.
const gapDays = new Set();
for (let g = 0; g < 3; g += 1) {
  const gapStart = Math.floor(random() * Math.max(totalDays - 10, 1));
  const gapLength = 5 + Math.floor(random() * 5);
  for (let d = gapStart; d < gapStart + gapLength; d += 1) gapDays.add(d);
}

const seed = db.transaction(() => {
  // Backdate the account so the earlier months are visible in the heatmap.
  // The column name is found by pattern in case it is not exactly created_at.
  const createdKey = Object.keys(user).find((key) => /created/i.test(key));
  db.prepare(`UPDATE users SET ${createdKey} = ? WHERE id = ?`)
    .run(`${toText(startMs)} 12:00:00`, user.id);

  db.prepare('DELETE FROM entries WHERE user_id = ?').run(user.id);

  let saved = 0;
  for (let day = 0; day < totalDays; day += 1) {
    if (gapDays.has(day)) continue;
    if (random() > 0.88) continue; // a few random missed days

    const salah = {};
    let anyPrayer = false;
    for (const [name, chance] of Object.entries(PRAYER_CHANCE)) {
      salah[name] = random() < chance;
      if (salah[name]) anyPrayer = true;
    }

    const quran = random() < 0.5 ? pickWeighted(QURAN) : null;
    const sadaqah = random() < 0.2 ? pickWeighted(SADAQAH) : null;

    // An empty check-in is never stored in the real app, so skip it here too.
    if (!anyPrayer && !quran && !sadaqah) continue;

    saveEntry(String(user.id), toText(startMs + day * DAY_MS), { salah, quran, sadaqah });
    saved += 1;
  }
  return saved;
});

console.log(`Saved ${seed()} check-ins for ${email} (${toText(startMs)} to ${toText(endMs)}).`);
