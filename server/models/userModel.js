const db = require('../db');

const insertUser = db.prepare(`
  INSERT INTO users (email, display_name, password_hash)
  VALUES (@email, @displayName, @passwordHash)
`);

const selectByEmail = db.prepare('SELECT * FROM users WHERE email = ?');

const selectById = db.prepare('SELECT id, email, display_name, created_at FROM users WHERE id = ?');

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

module.exports = { createUser, findUserByEmail, findUserById };