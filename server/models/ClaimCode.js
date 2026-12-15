/**
 * SPNBDigital - ClaimCode Model
 * Model untuk kode aktivasi kartu
 */

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ClaimCode = sequelize.define('ClaimCode', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    card_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
      references: {
        model: 'cards',
        key: 'id'
      }
    },
    code: {
      type: DataTypes.STRING(10),
      allowNull: false,
      unique: true,
      comment: 'Kode aktivasi unik'
    },
    is_used: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    used_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    used_ip: {
      type: DataTypes.STRING(45),
      allowNull: true,
      comment: 'IP address saat digunakan'
    }
  }, {
    tableName: 'claim_codes',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      { fields: ['code'], unique: true },
      { fields: ['card_id'], unique: true }
    ]
  });

  // Class method: Find by code
  ClaimCode.findByCode = async function(code) {
    return this.findOne({ 
      where: { code: code.toUpperCase() },
      include: [{ 
        model: sequelize.models.Card, 
        as: 'card' 
      }]
    });
  };

  // Class method: Verify code for card
  ClaimCode.verifyForCard = async function(code, cardId) {
    const claimCode = await this.findOne({
      where: { 
        code: code.toUpperCase(),
        card_id: cardId
      }
    });

    if (!claimCode) {
      return { valid: false, error: 'INVALID_CODE', message: 'Kode aktivasi tidak valid' };
    }

    if (claimCode.is_used) {
      return { valid: false, error: 'CODE_USED', message: 'Kode aktivasi sudah digunakan' };
    }

    return { valid: true, claimCode };
  };

  // Instance method: Mark as used
  ClaimCode.prototype.markAsUsed = async function(ipAddress = null) {
    this.is_used = true;
    this.used_at = new Date();
    this.used_ip = ipAddress;
    await this.save();
    return this;
  };

  return ClaimCode;
};
