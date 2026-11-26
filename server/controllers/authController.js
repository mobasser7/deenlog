const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const {
  createUser,
  findUserByEmail,
  findUserById,
  setLiked,
  updateDisplayName,
} = require('../models/userModel');

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
};

/**
 * A real bcrypt hash made once at startup. Login compares against it when the
 * email is unknown, so unknown and known emails take the same time. The rounds
 * (10) must match the ones register uses.
 */
const FAKE_HASH = bcrypt.hashSync('timing-equalizer', 10);

/** Signs a 7-day token and stores it in the login cookie. */
function setAuthCookie(res, userId) {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, { ...COOKIE_OPTIONS, maxAge: 7 * 24 * 60 * 60 * 1000 });
}

function emailPassCheck(body) {
  const rawEmail = body?.email;
  const password = body?.password;

  if (typeof rawEmail !== 'string') {
    return { error: 'Email is required' };
  }

  if (typeof password !== 'string') {
    return { error: 'Password is required' };
  }

  const cleanEmail = rawEmail.trim().toLowerCase();

  const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);
  if (!looksLikeEmail) {
    return { error: 'Email is not valid' };
  }

  if (password.length < 8 || password.length > 72) {
    return { error: 'Password must be 8 to 72 characters long' };
  }

  return { cleanEmail, password };
}

/** Shared by register and updateName, so the name rules live in one place. */
function checkDisplayName(value) {
  if (typeof value !== 'string') {
    return { error: 'Display name is required' };
  }

  // Trim first, so spaces around the name do not count toward the length.
  const cleanDisplayName = value.trim();
  if (cleanDisplayName.length < 2 || cleanDisplayName.length > 40) {
    return { error: 'Name must be 2 to 40 characters long' };
  }

  return { cleanDisplayName };
}

async function register(req, res) {
  const checked = emailPassCheck(req.body);

  if (checked.error) {
    return res.status(400).json({ error: checked.error });
  }

  const { cleanEmail, password } = checked;

  const checkedName = checkDisplayName(req.body?.displayName);

  if (checkedName.error) {
    return res.status(400).json({ error: checkedName.error });
  }
  const { cleanDisplayName } = checkedName;

  try {
    const existing = findUserByEmail(cleanEmail);
    if (existing) {
      return res.status(409).json({ error: 'Email already in use' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newId = createUser(cleanEmail, cleanDisplayName, passwordHash);
    setAuthCookie(res, newId);

    return res.status(201).json({
      id: newId,
      email: cleanEmail,
      displayName: cleanDisplayName,
    });
  } catch {
    return res.status(500).json({ error: 'Something went wrong' });
  }
}

async function login(req, res) {

  const checked = emailPassCheck(req.body);
  if (checked.error) {
    return res.status(400).json({ error: checked.error });
  }
  const { cleanEmail, password } = checked;

  try {
    const user = findUserByEmail(cleanEmail);

    // Always run the slow compare, even for an unknown email, so the response
    // time does not reveal whether the account exists.
    const hashToCheck = user ? user.password_hash : FAKE_HASH;
    const matches = await bcrypt.compare(password, hashToCheck);
    const passwordOk = Boolean(user) && matches;

    if (!passwordOk) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    setAuthCookie(res, user.id);

    return res.json({ id: user.id, email: user.email, displayName: user.display_name });
    
  } catch {
    return res.status(500).json({ error: 'Something went wrong' });
  }
}

function logout(req, res) {
  res.clearCookie('token', COOKIE_OPTIONS);
  return res.json({ message: 'Logged out' });
}

function me(req, res) {
  const user = findUserById(req.userId);

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  return res.json({
    id: user.id,
    email: user.email,
    displayName: user.display_name,
    createdAt: user.created_at,
    isLiked: Boolean(user.is_liked), // the database stores 0/1
  });
}

/**
 * Changes the logged-in user's display name. The user id comes from the
 * verified token (req.userId), never from the request body.
 */
function updateName(req, res) {
  const checked = checkDisplayName(req.body?.displayName);
  if (checked.error) {
    return res.status(400).json({ error: checked.error });
  }
  const { cleanDisplayName } = checked;

  try {
    const found = updateDisplayName(req.userId, cleanDisplayName);
    if (!found) {
      return res.status(404).json({ error: 'User not found' });
    }
    return res.json({ displayName: cleanDisplayName });
  } catch {
    return res.status(500).json({ error: 'Something went wrong' });
  }
}

/**
 * Sets whether the logged-in user liked the site. The page sends the wanted
 * value ({ liked: true } or { liked: false }), so repeating a request is safe.
 */
function setLike(req, res) {
  const liked = req.body?.liked;
  if (typeof liked !== 'boolean') {
    return res.status(400).json({ error: 'liked must be true or false' });
  }

  try {
    const found = setLiked(req.userId, liked);
    if (!found) {
      return res.status(404).json({ error: 'User not found' });
    }
    return res.json({ isLiked: liked });
  } catch {
    return res.status(500).json({ error: 'Something went wrong' });
  }
}

module.exports = { register, login, logout, me, updateName, setLike };