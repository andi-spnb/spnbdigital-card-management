/**
 * SPNBDigital - Store Model
 * Model untuk toko pelanggan
 */

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Store = sequelize.define('Store', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        len: [2, 100]
      }
    },
    owner_name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    whatsapp: {
      type: DataTypes.STRING(20),
      allowNull: false,
      validate: {
        is: /^[0-9+\-\s]+$/
      }
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    google_review_url: {
      type: DataTypes.STRING(500),
      allowNull: false,
      validate: {
        isUrl: true
      }
    },
    is_verified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      comment: 'URL sudah diverifikasi valid'
    }
  }, {
    tableName: 'stores',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  // Instance method: Update Google Review URL
  Store.prototype.updateGoogleReviewUrl = async function(newUrl) {
    this.google_review_url = newUrl;
    this.is_verified = false; // Reset verification
    await this.save();
    return this;
  };

  // Instance method: Get safe object
  Store.prototype.toSafeObject = function() {
    return {
      id: this.id,
      name: this.name,
      owner_name: this.owner_name,
      whatsapp: this.whatsapp,
      address: this.address,
      google_review_url: this.google_review_url,
      is_verified: this.is_verified,
      created_at: this.created_at,
      updated_at: this.updated_at
    };
  };

  return Store;
};
