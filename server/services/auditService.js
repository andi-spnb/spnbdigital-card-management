/**
 * SPNBDigital - Audit Service
 * Business logic untuk audit logging
 */

const { AuditLog } = require('../models');

/**
 * Log admin action
 * @param {Object} params
 */
const logAdminAction = async (params) => {
  const { action, entityType, entityId, user, req, details, status = 'success', errorMessage } = params;

  return AuditLog.logAction({
    action,
    entityType,
    entityId,
    actorType: 'admin',
    actorId: user?.id,
    actorName: user?.name,
    ipAddress: req?.ip,
    userAgent: req?.get?.('User-Agent'),
    details,
    status,
    errorMessage
  });
};

/**
 * Log owner action
 * @param {Object} params
 */
const logOwnerAction = async (params) => {
  const { action, entityType, entityId, ownerName, req, details, status = 'success', errorMessage } = params;

  return AuditLog.logAction({
    action,
    entityType,
    entityId,
    actorType: 'owner',
    actorName: ownerName,
    ipAddress: req?.ip,
    userAgent: req?.get?.('User-Agent'),
    details,
    status,
    errorMessage
  });
};

/**
 * Log public action
 * @param {Object} params
 */
const logPublicAction = async (params) => {
  const { action, entityType, entityId, req, details, status = 'success', errorMessage } = params;

  return AuditLog.logAction({
    action,
    entityType,
    entityId,
    actorType: 'public',
    ipAddress: req?.ip,
    userAgent: req?.get?.('User-Agent'),
    details,
    status,
    errorMessage
  });
};

/**
 * Log system action
 * @param {Object} params
 */
const logSystemAction = async (params) => {
  const { action, entityType, entityId, details, status = 'success', errorMessage } = params;

  return AuditLog.logAction({
    action,
    entityType,
    entityId,
    actorType: 'system',
    details,
    status,
    errorMessage
  });
};

module.exports = {
  logAdminAction,
  logOwnerAction,
  logPublicAction,
  logSystemAction
};
