/**
 * SPNBDigital - Public Routes
 * Routes untuk akses publik (tanpa autentikasi)
 */

const express = require('express');
const router = express.Router();
const publicController = require('../controllers/publicController');
const { activationLimiter } = require('../middleware/rateLimiter');
const { validateActivation } = require('../middleware/validator');

// GET /api/public/card/:token - Get card info by public token
router.get('/card/:token', publicController.getCardByToken);

// POST /api/public/activate - Aktivasi kartu
router.post('/activate', activationLimiter, validateActivation, publicController.activateCard);

// GET /api/public/verify-claim/:token/:code - Verify claim code
router.get('/verify-claim/:token/:code', publicController.verifyClaimCode);

module.exports = router;
