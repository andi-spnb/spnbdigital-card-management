/**
 * SPNBDigital - Audit Routes
 * Routes untuk audit log
 */

const express = require('express');
const router = express.Router();
const auditController = require('../controllers/auditController');
const { authMiddleware } = require('../middleware/auth.middleware');

// Semua routes memerlukan autentikasi
router.use(authMiddleware);

// GET /api/audit - List audit logs
router.get('/', auditController.listLogs);

// GET /api/audit/entity/:type/:id - Logs for specific entity
router.get('/entity/:type/:id', auditController.getEntityLogs);

// GET /api/audit/stats - Audit statistics
router.get('/stats', auditController.getStats);

module.exports = router;
