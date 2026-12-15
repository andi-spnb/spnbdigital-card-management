/**
 * SPNBDigital - User Model
 * Model untuk admin users
 */

const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const config = require('../config/app.config');

module.exports = (sequelize) => {
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    username: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
      validate: {
        len: [3, 50],
        isAlphanumeric: true
      }
    },
    password_hash: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    role: {
      type: DataTypes.ENUM('admin', 'superadmin'),
      defaultValue: 'admin'
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    last_login_at: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    tableName: 'users',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  // Instance method: Verify password
  User.prototype.verifyPassword = async function(password) {
    return bcrypt.compare(password, this.password_hash);
  };

  // Instance method: Get safe user object (tanpa password)
  User.prototype.toSafeObject = function() {
    return {
      id: this.id,
      username: this.username,
      name: this.name,
      role: this.role,
      is_active: this.is_active,
      last_login_at: this.last_login_at,
      created_at: this.created_at
    };
  };

  // Class method: Hash password
  User.hashPassword = async function(password) {
    return bcrypt.hash(password, config.security.bcryptRounds);
  };

  // Class method: Find by username
  User.findByUsername = async function(username) {
    return this.findOne({ where: { username } });
  };

  // Hook: Hash password before create
  User.beforeCreate(async (user) => {
    if (user.password_hash && !user.password_hash.startsWith('$2')) {
      user.password_hash = await User.hashPassword(user.password_hash);
    }
  });

  // Hook: Hash password before update (jika diubah)
  User.beforeUpdate(async (user) => {
    if (user.changed('password_hash') && !user.password_hash.startsWith('$2')) {
      user.password_hash = await User.hashPassword(user.password_hash);
    }
  });

  return User;
};
