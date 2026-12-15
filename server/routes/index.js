/**
 * SPNBDigital - API Routes Index
 * Menggabungkan semua routes
 */

const express = require('express');
const router = express.Router();

// Import route modules
const authRoutes = require('./auth.routes');
const cardRoutes = require('./card.routes');
const batchRoutes = require('./batch.routes');
const storeRoutes = require('./store.routes');
const dashboardRoutes = require('./dashboard.routes');
const publicRoutes = require('./public.routes');
const ownerRoutes = require('./owner.routes');
const auditRoutes = require('./audit.routes');
const orderRoutes = require('./order.routes');

// Mount routes
router.use('/auth', authRoutes);
router.use('/cards', cardRoutes);
router.use('/batches', batchRoutes);
router.use('/stores', storeRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/public', publicRoutes);
router.use('/owner', ownerRoutes);
router.use('/audit', auditRoutes);
router.use('/orders', orderRoutes);

module.exports = router;
