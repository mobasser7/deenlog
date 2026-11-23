const db = require('../db');

const insertUser = db.prepare(`
  INSERT INTO users (email, display_name, password_hash)
  VALUES (@email, @displayName, @passwordHash)
`);

const selectByEmail = db.prepare('SELECT * FROM users WHERE email = ?');

const selectById = db.prepare('SELECT id, email, display_name, created_at, is_liked FROM users WHERE id = ?');

const updateLiked = db.prepare('UPDATE users SET is_liked = ? WHERE id = ?');

const updateName = db.prepare('UPDATE users SET display_name = ? WHERE id = ?');

const selectLikeCount = db.prepare('SELECT COUNT(*) AS count FROM users WHERE is_liked = 1');

function createUser(email, displayName, passwordHash) {
  const info = insertUser.run({ email, displayName, passwordHash });
  return info.lastInsertRowid;
}

function findUserByEmail(email) {
  return selectByEmail.get(email);
}

function findUserById(id) {
  return selectById.get(id);
}

/**
 * Saves whether the user liked the site. SQLite stores true/false as 1/0.
 * Returns true if a user row was updated.
 */
function setLiked(id, liked) {
  const info = updateLiked.run(liked ? 1 : 0, id);
  return info.changes > 0;
}

/** Saves a new display name. Returns true if a user row was updated. */
function updateDisplayName(id, displayName) {
  const info = updateName.run(displayName, id);
  return info.changes > 0;
}

/** How many users have liked the site. COUNT(*) always returns one row. */
function countLikes() {
  return selectLikeCount.get().count;
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  setLiked,
  updateDisplayName,
  countLikes,
};