const { listEntries } = require('../models/entryModel');

function getEntries(req, res) {

    const userID = String(req.userId); // Get the user ID from the request object

  const entries = listEntries(userID);
  res.json(entries);
}

module.exports = { getEntries };