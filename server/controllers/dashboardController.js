/**
 * SPNBDigital - Dashboard Controller
 * Handler untuk dashboard admin
 */

const { Card, Batch, Store, AuditLog, sequelize } = require('../models');
const { Op } = require('sequelize');
const { asyncHandler } = require('../middleware/errorHandler');

/**
 * Get dashboard statistics
 * GET /api/dashboard/stats
 */
const getStats = asyncHandler(async (req, res) => {
  // Total cards
  const totalCards = await Card.count();

  // Cards by activation status
  const activeCards = await Card.count({ 
    where: { activation_status: 'ACTIVE', access_status: 'ENABLED' } 
  });
  const inactiveCards = await Card.count({ 
    where: { activation_status: 'UNACTIVATED' } 
  });
  const disabledCards = await Card.count({ 
    where: { access_status: 'DISABLED' } 
  });

  // Cards by sales status
  const stockCards = await Card.count({ 
    where: { sales_status: 'STOCK' } 
  });
  const soldCards = await Card.count({ 
    where: { sales_status: 'SOLD' } 
  });

  // Total stores
  const totalStores = await Store.count();

  // Total batches
  const totalBatches = await Batch.count();

  // Recent activations (last 7 days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  
  const recentActivations = await Card.count({
    where: {
      activated_at: { [Op.gte]: sevenDaysAgo }
    }
  });

  // Today's stats
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todayActivations = await Card.count({
    where: {
      activated_at: { [Op.gte]: today }
    }
  });

  const todayScans = await AuditLog.count({
    where: {
      action: 'CARD_SCANNED',
      created_at: { [Op.gte]: today }
    }
  });

  res.json({
    success: true,
    data: {
      stats: {
        totalCards,
        activeCards,
        inactiveCards,
        disabledCards,
        stockCards,
        soldCards,
        totalStores,
        totalBatches,
        recentActivations,
        todayActivations,
        todayScans
      }
    }
  });
});

/**
 * Get recent activity
 * GET /api/dashboard/recent-activity
 */
const getRecentActivity = asyncHandler(async (req, res) => {
  const { limit = 10 } = req.query;

  const activities = await AuditLog.findAll({
    where: {
      action: {
        [Op.in]: ['CARD_ACTIVATED', 'CARD_SCANNED', 'CARDS_GENERATED', 'STORE_UPDATED_BY_OWNER']
      }
    },
    order: [['created_at', 'DESC']],
    limit: parseInt(limit)
  });

  res.json({
    success: true,
    data: { activities }
  });
});

/**
 * Get chart data
 * GET /api/dashboard/chart-data
 */
const getChartData = asyncHandler(async (req, res) => {
  const { period = '7days' } = req.query;

  let days = 7;
  if (period === '30days') days = 30;
  if (period === '90days') days = 90;

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  startDate.setHours(0, 0, 0, 0);

  // Activations per day
  const activations = await Card.findAll({
    where: {
      activated_at: { [Op.gte]: startDate }
    },
    attributes: [
      [sequelize.fn('DATE', sequelize.col('activated_at')), 'date'],
      [sequelize.fn('COUNT', sequelize.col('id')), 'count']
    ],
    group: [sequelize.fn('DATE', sequelize.col('activated_at'))],
    raw: true
  });

  // Scans per day
  const scans = await AuditLog.findAll({
    where: {
      action: 'CARD_SCANNED',
      created_at: { [Op.gte]: startDate }
    },
    attributes: [
      [sequelize.fn('DATE', sequelize.col('created_at')), 'date'],
      [sequelize.fn('COUNT', sequelize.col('id')), 'count']
    ],
    group: [sequelize.fn('DATE', sequelize.col('created_at'))],
    raw: true
  });

  // Card status distribution
  const statusDistribution = await Card.findAll({
    attributes: [
      'activation_status',
      'access_status',
      [sequelize.fn('COUNT', sequelize.col('id')), 'count']
    ],
    group: ['activation_status', 'access_status'],
    raw: true
  });

  res.json({
    success: true,
    data: {
      activations,
      scans,
      statusDistribution
    }
  });
});

module.exports = {
  getStats,
  getRecentActivity,
  getChartData
};
