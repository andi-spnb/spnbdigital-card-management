/**
 * SPNBDigital - Audit Controller
 * Handler untuk audit logs
 */

const { AuditLog } = require('../models');
const { asyncHandler } = require('../middleware/errorHandler');
const { Op } = require('sequelize');

/**
 * List audit logs
 * GET /api/audit
 */
const listLogs = asyncHandler(async (req, res) => {
  const { 
    page = 1, 
    limit = 50, 
    action, 
    entityType, 
    actorType,
    status,
    startDate,
    endDate 
  } = req.query;

  const offset = (page - 1) * limit;
  const where = {};

  if (action) where.action = action;
  if (entityType) where.entity_type = entityType;
  if (actorType) where.actor_type = actorType;
  if (status) where.status = status;

  if (startDate || endDate) {
    where.created_at = {};
    if (startDate) where.created_at[Op.gte] = new Date(startDate);
    if (endDate) where.created_at[Op.lte] = new Date(endDate);
  }

  const { count, rows: logs } = await AuditLog.findAndCountAll({
    where,
    order: [['created_at', 'DESC']],
    limit: parseInt(limit),
    offset
  });

  res.json({
    success: true,
    data: {
      logs,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit)
      }
    }
  });
});

/**
 * Get logs for specific entity
 * GET /api/audit/entity/:type/:id
 */
const getEntityLogs = asyncHandler(async (req, res) => {
  const { type, id } = req.params;
  const { limit = 50 } = req.query;

  const logs = await AuditLog.getLogsForEntity(type, parseInt(id), parseInt(limit));

  res.json({
    success: true,
    data: { logs }
  });
});

/**
 * Get audit statistics
 * GET /api/audit/stats
 */
const getStats = asyncHandler(async (req, res) => {
  const { period = '7days' } = req.query;

  let days = 7;
  if (period === '30days') days = 30;
  if (period === '90days') days = 90;

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  // Count by action
  const actionCounts = await AuditLog.findAll({
    where: {
      created_at: { [Op.gte]: startDate }
    },
    attributes: [
      'action',
      [require('sequelize').fn('COUNT', require('sequelize').col('id')), 'count']
    ],
    group: ['action'],
    raw: true
  });

  // Count by status
  const statusCounts = await AuditLog.findAll({
    where: {
      created_at: { [Op.gte]: startDate }
    },
    attributes: [
      'status',
      [require('sequelize').fn('COUNT', require('sequelize').col('id')), 'count']
    ],
    group: ['status'],
    raw: true
  });

  // Total logs
  const totalLogs = await AuditLog.count({
    where: {
      created_at: { [Op.gte]: startDate }
    }
  });

  res.json({
    success: true,
    data: {
      period,
      totalLogs,
      actionCounts: actionCounts.reduce((acc, a) => {
        acc[a.action] = parseInt(a.count);
        return acc;
      }, {}),
      statusCounts: statusCounts.reduce((acc, s) => {
        acc[s.status] = parseInt(s.count);
        return acc;
      }, {})
    }
  });
});

module.exports = {
  listLogs,
  getEntityLogs,
  getStats
};
