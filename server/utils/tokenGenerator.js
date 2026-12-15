/**
 * SPNBDigital - Token Generator Utility
 * Utilitas untuk generate berbagai token dan kode
 */

const crypto = require('crypto');
const config = require('../config/app.config');

/**
 * Generate Card ID
 * Format: SPNB-00001
 * @param {number} number - Sequential number
 * @returns {string}
 */
const generateCardId = (number) => {
  const prefix = config.card.idPrefix;
  const paddedNumber = String(number).padStart(5, '0');
  return `${prefix}-${paddedNumber}`;
};

/**
 * Generate Public Token
 * Random alphanumeric token untuk URL publik
 * @param {number} length - Panjang token (default dari config)
 * @returns {string}
 */
const generatePublicToken = (length = config.card.publicTokenLength) => {
  // Karakter yang mudah dibaca (tanpa O, 0, I, l yang mirip)
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let token = '';
  
  const randomBytes = crypto.randomBytes(length);
  for (let i = 0; i < length; i++) {
    token += chars[randomBytes[i] % chars.length];
  }
  
  return token;
};

/**
 * Generate Claim Code
 * Kode aktivasi untuk pelanggan
 * @param {number} length - Panjang kode (default dari config)
 * @returns {string}
 */
const generateClaimCode = (length = config.card.claimCodeLength) => {
  // Hanya angka dan huruf kapital yang jelas
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  
  const randomBytes = crypto.randomBytes(length);
  for (let i = 0; i < length; i++) {
    code += chars[randomBytes[i] % chars.length];
  }
  
  return code;
};

/**
 * Generate Management Token
 * Token untuk akses portal pemilik toko
 * @returns {string} Base64URL encoded token
 */
const generateManagementToken = () => {
  return crypto.randomBytes(24).toString('base64url');
};

/**
 * Generate Batch Number
 * Format: BTH-YYYYMMDD-HHMM
 * @returns {string}
 */
const generateBatchNumber = () => {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
  const timeStr = now.toISOString().slice(11, 16).replace(':', '');
  return `${config.card.batchPrefix}-${dateStr}-${timeStr}`;
};

/**
 * Generate Order Number
 * Format: ORD-YYYYMMDD-XXXX
 * @returns {string}
 */
const generateOrderNumber = () => {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `ORD-${dateStr}-${random}`;
};

/**
 * Hash token menggunakan SHA256
 * @param {string} token
 * @returns {string} Hex encoded hash
 */
const hashToken = (token) => {
  return crypto.createHash('sha256').update(token).digest('hex');
};

/**
 * Generate random string
 * @param {number} length
 * @returns {string}
 */
const generateRandomString = (length = 32) => {
  return crypto.randomBytes(length).toString('hex').slice(0, length);
};

/**
 * Verify token format
 * @param {string} token
 * @param {string} type - 'public', 'claim', 'management'
 * @returns {boolean}
 */
const verifyTokenFormat = (token, type) => {
  if (!token || typeof token !== 'string') return false;

  switch (type) {
    case 'public':
      // 8 karakter alphanumeric uppercase
      return /^[A-Z0-9]{6,10}$/.test(token);
    case 'claim':
      // 8 karakter alphanumeric uppercase
      return /^[A-Z0-9]{6,10}$/.test(token);
    case 'management':
      // Base64URL encoded, ~32 karakter
      return /^[A-Za-z0-9_-]{20,40}$/.test(token);
    default:
      return false;
  }
};

module.exports = {
  generateCardId,
  generatePublicToken,
  generateClaimCode,
  generateManagementToken,
  generateBatchNumber,
  generateOrderNumber,
  hashToken,
  generateRandomString,
  verifyTokenFormat
};
