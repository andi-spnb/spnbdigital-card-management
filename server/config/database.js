/**
 * SPNBDigital - Database Configuration
 * Konfigurasi koneksi database menggunakan Sequelize
 */

const path = require('path');
require('dotenv').config();

// Konfigurasi berdasarkan dialect
const dialect = process.env.DB_DIALECT || 'sqlite';

const config = {
  dialect,
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  define: {
    timestamps: true,
    underscored: false, // Gunakan camelCase sesuai model
    freezeTableName: true
  }
};

// Konfigurasi SQLite
if (dialect === 'sqlite') {
  config.storage = path.resolve(__dirname, '../../', process.env.DB_STORAGE || './database/spnb_dev.sqlite');
}

// Konfigurasi MySQL
if (dialect === 'mysql') {
  config.host = process.env.DB_HOST || 'localhost';
  config.port = parseInt(process.env.DB_PORT, 10) || 3306;
  config.database = process.env.DB_NAME || 'spnbdigital_cards';
  config.username = process.env.DB_USER || 'root';
  config.password = process.env.DB_PASS || '';
  config.pool = {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  };
}

module.exports = config;
