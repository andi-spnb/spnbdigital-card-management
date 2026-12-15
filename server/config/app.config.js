/**
 * SPNBDigital - Application Configuration
 * Konfigurasi umum aplikasi
 */

require('dotenv').config();

module.exports = {
  // App
  app: {
    name: process.env.APP_NAME || 'SPNBDigital Card Management',
    env: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT, 10) || 3000,
    url: process.env.APP_URL || 'http://localhost:3000',
    publicUrl: process.env.PUBLIC_URL || 'http://localhost:3000'
  },

  // Security
  security: {
    sessionSecret: process.env.SESSION_SECRET || 'default-secret-change-me',
    adminAuthCode: process.env.ADMIN_AUTH_CODE || 'CHANGE-ME',
    jwtSecret: process.env.JWT_SECRET || 'jwt-secret-change-me',
    bcryptRounds: 10
  },

  // Rate Limiting
  rateLimit: {
    windowMinutes: parseInt(process.env.RATE_LIMIT_WINDOW_MINUTES, 10) || 15,
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS, 10) || 100,
    loginMax: parseInt(process.env.RATE_LIMIT_LOGIN_MAX, 10) || 5,
    activationMax: parseInt(process.env.RATE_LIMIT_ACTIVATION_MAX, 10) || 10
  },

  // Card Generation
  card: {
    idPrefix: process.env.CARD_ID_PREFIX || 'SPNB',
    batchPrefix: process.env.BATCH_PREFIX || 'BTH',
    publicTokenLength: parseInt(process.env.PUBLIC_TOKEN_LENGTH, 10) || 8,
    claimCodeLength: parseInt(process.env.CLAIM_CODE_LENGTH, 10) || 8
  },

  // QR Code
  qr: {
    defaultSize: parseInt(process.env.QR_DEFAULT_SIZE, 10) || 256,
    errorCorrection: process.env.QR_ERROR_CORRECTION || 'M'
  },

  // Google Review URL Validation
  google: {
    allowedDomains: (process.env.GOOGLE_ALLOWED_DOMAINS || 'google.com,google.co.id,g.page,goo.gl,maps.google.com,maps.app.goo.gl').split(',')
  },

  // Session
  session: {
    name: 'spnb_session',
    secret: process.env.SESSION_SECRET || 'default-secret-change-me',
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'lax'
  },

  // Logging
  logging: {
    level: process.env.LOG_LEVEL || 'debug',
    format: process.env.LOG_FORMAT || 'dev'
  }
};
