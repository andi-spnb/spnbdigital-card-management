/**
 * SPNBDigital - Batch Routes
 * Routes untuk manajemen batch
 */

const express = require('express');
const router = express.Router();
const batchController = require('../controllers/batchController');
const { authMiddleware } = require('../middleware/auth.middleware');

// Semua routes memerlukan autentikasi
router.use(authMiddleware);

// GET /api/batches - List semua batch
router.get('/', batchController.listBatches);

// GET /api/batches/:id - Detail batch
router.get('/:id', batchController.getBatch);

// GET /api/batches/:id/cards - Kartu dalam batch
router.get('/:id/cards', batchController.getBatchCards);

// GET /api/batches/:id/qr/download - Download QR codes as ZIP
router.get('/:id/qr/download', batchController.downloadQrCodes);

// GET /api/batches/:id/nfc/export - Export NFC URLs as CSV
router.get('/:id/nfc/export', batchController.exportNfcUrls);

module.exports = router;
