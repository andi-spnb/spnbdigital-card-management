/**
 * SPNBDigital - Card Routes
 * Routes untuk manajemen kartu
 */

const express = require('express');
const router = express.Router();
const cardController = require('../controllers/cardController');
const { authMiddleware } = require('../middleware/auth.middleware');
const { validateGenerateCards } = require('../middleware/validator');

// Semua routes memerlukan autentikasi
router.use(authMiddleware);

// POST /api/cards/generate - Generate kartu baru
router.post('/generate', validateGenerateCards, cardController.generateCards);

// GET /api/cards - List semua kartu
router.get('/', cardController.listCards);

// GET /api/cards/:id - Detail kartu
router.get('/:id', cardController.getCard);

// PUT /api/cards/:id/disable - Disable kartu
router.put('/:id/disable', cardController.disableCard);

// PUT /api/cards/:id/enable - Enable kartu
router.put('/:id/enable', cardController.enableCard);

// PUT /api/cards/:id/sell - Mark as sold
router.put('/:id/sell', cardController.markAsSold);

// GET /api/cards/:id/qr - Get QR code
router.get('/:id/qr', cardController.getQrCode);

module.exports = router;
