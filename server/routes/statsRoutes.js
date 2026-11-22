const express = require('express');
const router = express.Router();
const statsController = require('../controllers/statsController');

// Public on purpose: logged-out visitors see the like count too.
router.get('/likes', statsController.likes);

module.exports = router;