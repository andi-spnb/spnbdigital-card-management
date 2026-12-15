/**
 * SPNBDigital - Express Application Setup
 * Konfigurasi Express.js dan middleware
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const session = require('express-session');
const path = require('path');
const config = require('./config/app.config');

// Create Express app
const app = express();

// ===========================================
// SECURITY MIDDLEWARE
// ===========================================

// Helmet untuk security headers
app.use(helmet({
  contentSecurityPolicy: config.app.env === 'development' ? false : {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://cdn.tailwindcss.com", "https://fonts.googleapis.com"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://cdn.tailwindcss.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"]
    }
  },
  crossOriginEmbedderPolicy: false
}));

// CORS
const corsOptions = {
  credentials: true
};

// Di production, kunci origin ke APP_URL. Bila APP_URL kosong,
// matikan CORS cross-origin (tetap aman karena frontend dilayani
// dari domain yang sama).
if (config.app.env === 'development') {
  corsOptions.origin = true;
} else if (config.app.url) {
  corsOptions.origin = [config.app.url];
} else {
  corsOptions.origin = false;
}

app.use(cors(corsOptions));

// ===========================================
// BODY PARSING
// ===========================================

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ===========================================
// LOGGING
// ===========================================

if (config.app.env !== 'test') {
  app.use(morgan(config.logging.format));
}

// ===========================================
// SESSION
// ===========================================

// Peringatan bila production masih memakai secret default
if (config.app.env === 'production' && (
  !config.session.secret ||
  config.session.secret === 'default-secret-change-me' ||
  config.session.secret === 'dev-secret-key-change-in-production'
)) {
  console.error('⛔ FATAL: SESSION_SECRET belum diisi / masih default di production.');
  console.error('   Set SESSION_SECRET di environment variable (openssl rand -hex 32).');
  process.exit(1);
}

app.use(session({
  name: config.session.name,
  secret: config.session.secret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: config.session.maxAge,
    secure: config.session.secure,
    httpOnly: config.session.httpOnly,
    sameSite: config.session.sameSite
  }
}));

// ===========================================
// STATIC FILES
// ===========================================

// Serve frontend files
app.use('/app', express.static(path.join(__dirname, '../app'), { maxAge: '1h' }));
app.use('/assets', express.static(path.join(__dirname, '../assets'), { maxAge: '1d' }));
app.use('/public', express.static(path.join(__dirname, '../public'), { maxAge: '1h' }));

// Serve showcase (index.html) as landing page
app.use(express.static(path.join(__dirname, '..')));

// ===========================================
// API ROUTES
// ===========================================

// Health check (dipakai Docker HEALTHCHECK dan uptime monitoring)
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    app: config.app.name,
    env: config.app.env,
    uptime: process.uptime()
  });
});

// Import and use API routes
const routes = require('./routes');
app.use('/api', routes);

// ===========================================
// PUBLIC CARD REDIRECT
// ===========================================

// Redirect handler untuk /c/:token
app.get('/c/:token', async (req, res, next) => {
  try {
    const publicController = require('./controllers/publicController');
    await publicController.handleRedirect(req, res);
  } catch (error) {
    next(error);
  }
});

// ===========================================
// FRONTEND ROUTES (SPA-like)
// ===========================================

// Login page
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '../app/login.html'));
});

// Dashboard
app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, '../app/dashboard.html'));
});

// Other admin pages
const adminPages = ['kartu', 'aktivasi', 'toko', 'riwayat', 'generator-qr', 'pengaturan'];
adminPages.forEach(page => {
  app.get(`/${page}`, (req, res) => {
    res.sendFile(path.join(__dirname, `../app/${page}.html`));
  });
});

// Owner portal
app.get('/owner/:token', (req, res) => {
  res.sendFile(path.join(__dirname, '../app/owner-portal.html'));
});

// Public activation page
app.get('/aktivasi/:token', (req, res) => {
  res.sendFile(path.join(__dirname, '../app/aktivasi-publik.html'));
});

// ===========================================
// ERROR HANDLING
// ===========================================

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    error: 'NOT_FOUND',
    message: `Endpoint ${req.method} ${req.path} tidak ditemukan`
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);

  // Body parser error (JSON malformed, payload terlalu besar)
  if (err.type === 'entity.parse.failed' || err.type === 'entity.too.large') {
    return res.status(400).json({
      success: false,
      error: 'BAD_REQUEST',
      message: 'Body request tidak valid'
    });
  }

  // Sequelize validation error
  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      success: false,
      error: 'VALIDATION_ERROR',
      message: 'Data tidak valid',
      details: err.errors.map(e => ({
        field: e.path,
        message: e.message
      }))
    });
  }

  // Sequelize unique constraint error
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({
      success: false,
      error: 'DUPLICATE_ERROR',
      message: 'Data sudah ada',
      details: err.errors.map(e => ({
        field: e.path,
        message: e.message
      }))
    });
  }

  // ApiError bawaan aplikasi (contoh: 401 kredensial salah, 403 forbidden)
  // Message-nya aman untuk ditampilkan ke klien karena memang disusun
  // untuk user, bukan stack trace.
  if (err.name === 'ApiError' || err.constructor?.name === 'ApiError') {
    return res.status(err.statusCode || 400).json({
      success: false,
      error: err.code || 'API_ERROR',
      message: err.message
    });
  }

  // Default error response
  const statusCode = err.statusCode || 500;
  const isProduction = config.app.env === 'production';
  res.status(statusCode).json({
    success: false,
    error: err.code || 'INTERNAL_ERROR',
    message: isProduction ? 'Terjadi kesalahan pada server' : err.message
  });
});

module.exports = app;
