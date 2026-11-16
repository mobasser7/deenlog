const express = require('express');
const router = express.Router();
const entriesController = require('../controllers/entriesController');
const {cookieAuth} = require('../middleware/requireAuth');

router.get('/', cookieAuth, entriesController.getEntries);

module.exports = router;