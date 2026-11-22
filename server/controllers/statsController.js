const { countLikes } = require('../models/userModel');

/** Public: the total number of likes. Returns only the number, no user data. */
function likes(req, res) {
  try {
    return res.json({ count: countLikes() });
  } catch {
    return res.status(500).json({ error: 'Something went wrong' });
  }
}

module.exports = { likes };