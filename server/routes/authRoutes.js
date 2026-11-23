const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { cookieAuth } = require('../middleware/requireAuth');


router.post('/register', authController.register);
router.post('/login', authController.login)
router.post ('/logout', authController.logout)
router.get('/me', cookieAuth, authController.me)
router.patch('/me', cookieAuth, authController.updateName)
router.put('/me/like', cookieAuth, authController.setLike)

module.exports = router;