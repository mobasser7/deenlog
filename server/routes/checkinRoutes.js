const express = require('express');
const router = express.Router();
const checkinController = require('../controllers/checkinController');
const { cookieAuth } = require('../middleware/requireAuth');


router.post('/', cookieAuth, checkinController.saveCheckin);

module.exports = router;
