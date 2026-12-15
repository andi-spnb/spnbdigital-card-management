/**
 * SPNBDigital - Card Model
 * Model untuk kartu Google Review
 */

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Card = sequelize.define('Card', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    card_id: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
      comment: 'ID kartu yang tercetak (SPNB-00001)'
    },
    public_token: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
      comment: 'Token untuk URL publik'
    },
    batch_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'batches',
        key: 'id'
      }
    },
    store_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'stores',
        key: 'id'
      }
    },
    order_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'orders',
        key: 'id'
      }
    },
    sales_status: {
      type: DataTypes.ENUM('STOCK', 'SOLD'),
      defaultValue: 'STOCK',
      comment: 'Status penjualan'
    },
    activation_status: {
      type: DataTypes.ENUM('UNACTIVATED', 'ACTIVE'),
      defaultValue: 'UNACTIVATED',
      comment: 'Status aktivasi'
    },
    access_status: {
      type: DataTypes.ENUM('ENABLED', 'DISABLED', 'REVOKED'),
      defaultValue: 'ENABLED',
      comment: 'Status akses'
    },
    qr_status: {
      type: DataTypes.ENUM('GENERATED', 'PRINTED', 'VERIFIED'),
      defaultValue: 'GENERATED',
      comment: 'Status QR Code'
    },
    nfc_status: {
      type: DataTypes.ENUM('URL_READY', 'WRITTEN', 'VERIFIED'),
      defaultValue: 'URL_READY',
      comment: 'Status NFC'
    },
    activated_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    sold_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    disabled_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    disabled_reason: {
      type: DataTypes.STRING(255),
      allowNull: true
    }
  }, {
    tableName: 'cards',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      { fields: ['public_token'], unique: true },
      { fields: ['card_id'], unique: true },
      { fields: ['batch_id'] },
      { fields: ['store_id'] },
      { fields: ['sales_status', 'activation_status'] }
    ]
  });

  // Class method: Find by public token
  Card.findByToken = async function(token) {
    return this.findOne({ 
      where: { public_token: token },
      include: [
        { model: sequelize.models.Store, as: 'store' },
        { model: sequelize.models.ClaimCode, as: 'claimCode' }
      ]
    });
  };

  // Class method: Find by card ID
  Card.findByCardId = async function(cardId) {
    return this.findOne({ where: { card_id: cardId } });
  };

  // Instance method: Get public URL
  Card.prototype.getPublicUrl = function(baseUrl) {
    return `${baseUrl}/c/${this.public_token}`;
  };

  // Instance method: Check if can be activated
  Card.prototype.canBeActivated = function() {
    return this.activation_status === 'UNACTIVATED' && 
           this.access_status === 'ENABLED';
  };

  // Instance method: Check if should redirect
  Card.prototype.shouldRedirect = function() {
    return this.activation_status === 'ACTIVE' && 
           this.access_status === 'ENABLED';
  };

  // Instance method: Activate card
  Card.prototype.activate = async function(storeId) {
    this.store_id = storeId;
    this.activation_status = 'ACTIVE';
    this.activated_at = new Date();
    await this.save();
    return this;
  };

  // Instance method: Disable card
  Card.prototype.disable = async function(reason = null) {
    this.access_status = 'DISABLED';
    this.disabled_at = new Date();
    this.disabled_reason = reason;
    await this.save();
    return this;
  };

  // Instance method: Enable card
  Card.prototype.enable = async function() {
    this.access_status = 'ENABLED';
    this.disabled_at = null;
    this.disabled_reason = null;
    await this.save();
    return this;
  };

  // Instance method: Mark as sold
  Card.prototype.markAsSold = async function(orderId = null) {
    this.sales_status = 'SOLD';
    this.sold_at = new Date();
    if (orderId) this.order_id = orderId;
    await this.save();
    return this;
  };

  return Card;
};
