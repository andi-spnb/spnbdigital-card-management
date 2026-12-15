/**
 * SPNBDigital - Owner Routes
 * Routes untuk portal pemilik toko
 */

const express = require('express');
const router = express.Router();
const ownerController = require('../controllers/ownerController');
const { validateOwnerUpdate } = require('../middleware/validator');

// GET /api/owner/verify/:token - Verify management token
router.get('/verify/:token', ownerController.verifyToken);

// GET /api/owner/:token/store - Get store info
router.get('/:token/store', ownerController.getStoreInfo);

// PUT /api/owner/:token/store - Update store info
router.put('/:token/store', validateOwnerUpdate, ownerController.updateStoreInfo);

// GET /api/owner/:token/card - Get card info
router.get('/:token/card', ownerController.getCardInfo);

module.exports = router;
