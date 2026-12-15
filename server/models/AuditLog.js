/**
 * SPNBDigital - AuditLog Model
 * Model untuk mencatat semua aktivitas penting
 */

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const AuditLog = sequelize.define('AuditLog', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    action: {
      type: DataTypes.STRING(50),
      allowNull: false,
      comment: 'Jenis aksi: CARD_GENERATE, CARD_ACTIVATE, CARD_DISABLE, LOGIN, dll'
    },
    entity_type: {
      type: DataTypes.STRING(30),
      allowNull: false,
      comment: 'Tipe entitas: card, batch, store, user'
    },
    entity_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'ID entitas yang terkait'
    },
    actor_type: {
      type: DataTypes.ENUM('admin', 'owner', 'system', 'public'),
      allowNull: false,
      comment: 'Siapa yang melakukan aksi'
    },
    actor_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'ID aktor (user_id atau null untuk public/system)'
    },
    actor_name: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Nama aktor untuk display'
    },
    ip_address: {
      type: DataTypes.STRING(45),
      allowNull: true
    },
    user_agent: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    details: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Detail tambahan dalam format JSON'
    },
    status: {
      type: DataTypes.ENUM('success', 'failed', 'warning'),
      defaultValue: 'success'
    },
    error_message: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'audit_logs',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false, // Audit logs tidak perlu updated_at
    indexes: [
      { fields: ['action'] },
      { fields: ['entity_type', 'entity_id'] },
      { fields: ['actor_type', 'actor_id'] },
      { fields: ['created_at'] }
    ]
  });

  // Class method: Log action
  AuditLog.logAction = async function(params) {
    const {
      action,
      entityType,
      entityId = null,
      actorType,
      actorId = null,
      actorName = null,
      ipAddress = null,
      userAgent = null,
      details = null,
      status = 'success',
      errorMessage = null
    } = params;

    return this.create({
      action,
      entity_type: entityType,
      entity_id: entityId,
      actor_type: actorType,
      actor_id: actorId,
      actor_name: actorName,
      ip_address: ipAddress,
      user_agent: userAgent,
      details,
      status,
      error_message: errorMessage
    });
  };

  // Class method: Get logs for entity
  AuditLog.getLogsForEntity = async function(entityType, entityId, limit = 50) {
    return this.findAll({
      where: { 
        entity_type: entityType, 
        entity_id: entityId 
      },
      order: [['created_at', 'DESC']],
      limit
    });
  };

  // Class method: Get recent logs
  AuditLog.getRecentLogs = async function(limit = 100, filters = {}) {
    const where = {};
    
    if (filters.action) where.action = filters.action;
    if (filters.entityType) where.entity_type = filters.entityType;
    if (filters.actorType) where.actor_type = filters.actorType;
    if (filters.status) where.status = filters.status;

    return this.findAll({
      where,
      order: [['created_at', 'DESC']],
      limit
    });
  };

  return AuditLog;
};
