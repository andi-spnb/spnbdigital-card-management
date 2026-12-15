/**
 * SPNBDigital - ManagementToken Model
 * Model untuk token akses portal pemilik toko
 */

const { DataTypes } = require('sequelize');
const crypto = require('crypto');

module.exports = (sequelize) => {
  const ManagementToken = sequelize.define('ManagementToken', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    card_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'cards',
        key: 'id'
      }
    },
    token_hash: {
      type: DataTypes.STRING(255),
      allowNull: false,
      comment: 'SHA256 hash of the token'
    },
    is_revoked: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    revoked_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    revoked_reason: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    last_used_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    expires_at: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'Token expiration date'
    }
  }, {
    tableName: 'management_tokens',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      { fields: ['token_hash'] },
      { fields: ['card_id'] }
    ]
  });

  // Class method: Generate new token
  ManagementToken.generateToken = function() {
    // Generate 32 character random token
    return crypto.randomBytes(24).toString('base64url');
  };

  // Class method: Hash token
  ManagementToken.hashToken = function(token) {
    return crypto.createHash('sha256').update(token).digest('hex');
  };

  // Class method: Create token for card
  ManagementToken.createForCard = async function(cardId, expiresInDays = 365) {
    // Revoke existing tokens for this card
    await this.update(
      { is_revoked: true, revoked_at: new Date(), revoked_reason: 'New token generated' },
      { where: { card_id: cardId, is_revoked: false } }
    );

    // Generate new token
    const plainToken = this.generateToken();
    const tokenHash = this.hashToken(plainToken);

    // Calculate expiration
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + expiresInDays);

    // Create record
    const managementToken = await this.create({
      card_id: cardId,
      token_hash: tokenHash,
      expires_at: expiresAt
    });

    // Return plain token (only returned once!)
    return {
      token: plainToken,
      expires_at: expiresAt,
      id: managementToken.id
    };
  };

  // Class method: Verify token
  ManagementToken.verifyToken = async function(plainToken) {
    const tokenHash = this.hashToken(plainToken);
    
    const managementToken = await this.findOne({
      where: { token_hash: tokenHash },
      include: [{
        model: sequelize.models.Card,
        as: 'card',
        include: [{
          model: sequelize.models.Store,
          as: 'store'
        }]
      }]
    });

    if (!managementToken) {
      return { valid: false, error: 'INVALID_TOKEN', message: 'Token tidak valid' };
    }

    if (managementToken.is_revoked) {
      return { valid: false, error: 'TOKEN_REVOKED', message: 'Token sudah dicabut' };
    }

    if (managementToken.expires_at && new Date() > managementToken.expires_at) {
      return { valid: false, error: 'TOKEN_EXPIRED', message: 'Token sudah kadaluarsa' };
    }

    // Update last used
    managementToken.last_used_at = new Date();
    await managementToken.save();

    return { 
      valid: true, 
      managementToken,
      card: managementToken.card,
      store: managementToken.card?.store
    };
  };

  // Instance method: Revoke token
  ManagementToken.prototype.revoke = async function(reason = null) {
    this.is_revoked = true;
    this.revoked_at = new Date();
    this.revoked_reason = reason;
    await this.save();
    return this;
  };

  return ManagementToken;
};
