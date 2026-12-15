/**
 * SPNBDigital - Model Loader & Associations
 * File ini menginisialisasi semua model dan relasi antar model
 */

const { Sequelize } = require('sequelize');
const config = require('../config/database');

// Initialize Sequelize
const sequelize = new Sequelize(config);

// Import model definitions
const UserDef = require('./User');
const BatchDef = require('./Batch');
const CardDef = require('./Card');
const ClaimCodeDef = require('./ClaimCode');
const StoreDef = require('./Store');
const ManagementTokenDef = require('./ManagementToken');
const OrderDef = require('./Order');
const AuditLogDef = require('./AuditLog');

// Initialize models
const User = UserDef(sequelize);
const Batch = BatchDef(sequelize);
const Card = CardDef(sequelize);
const ClaimCode = ClaimCodeDef(sequelize);
const Store = StoreDef(sequelize);
const ManagementToken = ManagementTokenDef(sequelize);
const Order = OrderDef(sequelize);
const AuditLog = AuditLogDef(sequelize);

// ============================================
// ASSOCIATIONS / RELASI ANTAR MODEL
// ============================================

// User <-> Batch (Admin creates batches)
User.hasMany(Batch, { 
  foreignKey: 'created_by', 
  as: 'batches' 
});
Batch.belongsTo(User, { 
  foreignKey: 'created_by', 
  as: 'creator' 
});

// User <-> Order (Admin creates orders)
User.hasMany(Order, { 
  foreignKey: 'created_by', 
  as: 'orders' 
});
Order.belongsTo(User, { 
  foreignKey: 'created_by', 
  as: 'creator' 
});

// Batch <-> Card (Batch contains many cards)
Batch.hasMany(Card, { 
  foreignKey: 'batch_id', 
  as: 'cards' 
});
Card.belongsTo(Batch, { 
  foreignKey: 'batch_id', 
  as: 'batch' 
});

// Store <-> Card (Store owns cards after activation)
Store.hasMany(Card, { 
  foreignKey: 'store_id', 
  as: 'cards' 
});
Card.belongsTo(Store, { 
  foreignKey: 'store_id', 
  as: 'store' 
});

// Order <-> Card (Order contains cards)
Order.hasMany(Card, { 
  foreignKey: 'order_id', 
  as: 'cards' 
});
Card.belongsTo(Order, { 
  foreignKey: 'order_id', 
  as: 'order' 
});

// Card <-> ClaimCode (One-to-One)
Card.hasOne(ClaimCode, { 
  foreignKey: 'card_id', 
  as: 'claimCode' 
});
ClaimCode.belongsTo(Card, { 
  foreignKey: 'card_id', 
  as: 'card' 
});

// Card <-> ManagementToken (One-to-Many, tapi biasanya hanya 1 aktif)
Card.hasMany(ManagementToken, { 
  foreignKey: 'card_id', 
  as: 'managementTokens' 
});
ManagementToken.belongsTo(Card, { 
  foreignKey: 'card_id', 
  as: 'card' 
});

// ============================================
// SYNC DATABASE
// ============================================

/**
 * Sinkronisasi database
 * @param {Object} options - Opsi sync
 * @param {boolean} options.force - Drop tables jika ada (HATI-HATI!)
 * @param {boolean} options.alter - Alter tables untuk match model
 */
const syncDatabase = async (options = {}) => {
  try {
    // Default: alter mode untuk development
    const syncOptions = {
      alter: options.alter !== undefined ? options.alter : true,
      force: options.force || false
    };

    console.log('🔄 Menyinkronkan database...');
    await sequelize.sync(syncOptions);
    console.log('✅ Database berhasil disinkronkan!');
    
    return true;
  } catch (error) {
    console.error('❌ Gagal menyinkronkan database:', error);
    throw error;
  }
};

/**
 * Test koneksi database
 */
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Koneksi database berhasil!');
    return true;
  } catch (error) {
    console.error('❌ Gagal terkoneksi ke database:', error);
    throw error;
  }
};

/**
 * Close database connection
 */
const closeConnection = async () => {
  await sequelize.close();
  console.log('🔌 Koneksi database ditutup.');
};

// ============================================
// EXPORT
// ============================================

module.exports = {
  sequelize,
  Sequelize,
  
  // Models
  User,
  Batch,
  Card,
  ClaimCode,
  Store,
  ManagementToken,
  Order,
  AuditLog,
  
  // Utilities
  syncDatabase,
  testConnection,
  closeConnection
};
