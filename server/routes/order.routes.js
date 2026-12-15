/**
 * SPNBDigital - Order Routes
 * Routes untuk manajemen pesanan
 */

const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { authMiddleware } = require('../middleware/auth.middleware');

// All routes require authentication
router.use(authMiddleware);

// Get order statistics
router.get('/stats', orderController.getOrderStats);

// Get all orders
router.get('/', orderController.getOrders);

// Get single order
router.get('/:id', orderController.getOrder);

// Create new order
router.post('/', orderController.createOrder);

// Update order
router.put('/:id', orderController.updateOrder);

// Update order status
router.put('/:id/status', orderController.updateOrderStatus);

// Assign cards to order
router.post('/:id/cards', orderController.assignCards);

module.exports = router;
