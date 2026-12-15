/**
 * SPNBDigital - Dashboard Routes
 * Routes untuk dashboard admin
 */

const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { authMiddleware } = require('../middleware/auth.middleware');

// Semua routes memerlukan autentikasi
router.use(authMiddleware);

// GET /api/dashboard/stats - Statistik dashboard
router.get('/stats', dashboardController.getStats);

// GET /api/dashboard/recent-activity - Aktivitas terbaru
router.get('/recent-activity', dashboardController.getRecentActivity);

// GET /api/dashboard/chart-data - Data untuk chart
router.get('/chart-data', dashboardController.getChartData);

module.exports = router;
