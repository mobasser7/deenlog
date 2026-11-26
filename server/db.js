const Database = require('better-sqlite3');
const DB_PATH = process.env.DB_PATH || 'deenlog.db';

const db = new Database(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL,
    entry_date TEXT NOT NULL,
    fajr INTEGER NOT NULL DEFAULT 0,
    dhuhr INTEGER NOT NULL DEFAULT 0,
    asr INTEGER NOT NULL DEFAULT 0,
    maghrib INTEGER NOT NULL DEFAULT 0,
    isha INTEGER NOT NULL DEFAULT 0,
    quran TEXT,
    sadaqah TEXT ,
    UNIQUE (user_id, entry_date)
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    display_name TEXT NOT NULL CHECK (length(display_name) <= 40),
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_liked INTEGER NOT NULL DEFAULT 0
  )
`);

module.exports = db;