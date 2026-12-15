/**
 * SPNBDigital - Auth Routes
 * Routes untuk autentikasi admin
 */

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { loginLimiter } = require('../middleware/rateLimiter');
const { validateLogin } = require('../middleware/validator');

// POST /api/auth/login - Login admin
router.post('/login', loginLimiter, validateLogin, authController.login);

// POST /api/auth/logout - Logout admin
router.post('/logout', authController.logout);

// GET /api/auth/me - Get current user
router.get('/me', authController.getCurrentUser);

// POST /api/auth/verify-code - Verify authorization code
router.post('/verify-code', authController.verifyAuthCode);

module.exports = router;
