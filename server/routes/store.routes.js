/**
 * SPNBDigital - Store Routes
 * Routes untuk manajemen toko
 */

const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const { authMiddleware } = require('../middleware/auth.middleware');

// Semua routes memerlukan autentikasi
router.use(authMiddleware);

// GET /api/stores - List semua toko
router.get('/', storeController.listStores);

// GET /api/stores/:id - Detail toko
router.get('/:id', storeController.getStore);

// PUT /api/stores/:id - Update toko
router.put('/:id', storeController.updateStore);

// GET /api/stores/:id/cards - Kartu milik toko
router.get('/:id/cards', storeController.getStoreCards);

module.exports = router;
