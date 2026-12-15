/**
 * SPNBDigital - Rate Limiter Middleware
 * Pembatasan request untuk keamanan
 */

const rateLimit = require('express-rate-limit');
const config = require('../config/app.config');

/**
 * General API rate limiter
 */
const apiLimiter = rateLimit({
  windowMs: config.rateLimit.windowMinutes * 60 * 1000,
  max: config.rateLimit.maxRequests,
  message: {
    success: false,
    error: 'RATE_LIMIT_EXCEEDED',
    message: `Terlalu banyak request. Coba lagi dalam ${config.rateLimit.windowMinutes} menit.`
  },
  standardHeaders: true,
  legacyHeaders: false
});

/**
 * Login rate limiter - lebih ketat
 */
const loginLimiter = rateLimit({
  windowMs: config.rateLimit.windowMinutes * 60 * 1000,
  max: config.rateLimit.loginMax,
  message: {
    success: false,
    error: 'LOGIN_RATE_LIMIT',
    message: `Terlalu banyak percobaan login. Coba lagi dalam ${config.rateLimit.windowMinutes} menit.`
  },
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true // Hanya hitung yang gagal
});

/**
 * Activation rate limiter
 */
const activationLimiter = rateLimit({
  windowMs: config.rateLimit.windowMinutes * 60 * 1000,
  max: config.rateLimit.activationMax,
  message: {
    success: false,
    error: 'ACTIVATION_RATE_LIMIT',
    message: `Terlalu banyak percobaan aktivasi. Coba lagi dalam ${config.rateLimit.windowMinutes} menit.`
  },
  standardHeaders: true,
  legacyHeaders: false
});

/**
 * QR generation rate limiter
 */
const qrLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 menit
  max: 30, // 30 QR per menit
  message: {
    success: false,
    error: 'QR_RATE_LIMIT',
    message: 'Terlalu banyak request QR. Coba lagi dalam 1 menit.'
  }
});

module.exports = {
  apiLimiter,
  loginLimiter,
  activationLimiter,
  qrLimiter
};
