const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { cookieAuth } = require('../middleware/requireAuth');
const rateLimit = require('express-rate-limit');


const loginLimiter = rateLimit({
    
    windowMs: 60 * 60 * 1000, // 1 hour
    limit: 10, // Limit each IP to 10 login requests per `window` (here, per hour)
    message: {error: 'Too many unsuccessful login attempts, please try again after 1 hour'},
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    skipSuccessfulRequests: true,
})
const registerLimiter = rateLimit({
    
    windowMs: 60 * 60 * 1000, // 1 hour
    limit: 10, // Limit each IP to 10 login requests per `window` (here, per hour)
    message: {error: 'Too many register attempts from the same device, please try again after 1 hour'},
    standardHeaders: 'draft-7',
    legacyHeaders: false,
})


router.post('/register', registerLimiter, authController.register);
router.post('/login', loginLimiter, authController.login)
router.post ('/logout', authController.logout)
router.get('/me', cookieAuth, authController.me)
router.patch('/me', cookieAuth, authController.updateName)
router.put('/me/like', cookieAuth, authController.setLike)

module.exports = router;