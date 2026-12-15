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
app.use(cors({
  origin: config.app.env === 'development' ? true : config.app.url,
  credentials: true
}));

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
app.use('/app', express.static(path.join(__dirname, '../app')));
app.use('/assets', express.static(path.join(__dirname, '../assets')));
app.use('/public', express.static(path.join(__dirname, '../public')));

// Serve showcase (index.html) as landing page
app.use(express.static(path.join(__dirname, '..')));

// ===========================================
// API ROUTES
// ===========================================

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    app: config.app.name,
    env: config.app.env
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

  // Default error response
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    error: err.code || 'INTERNAL_ERROR',
    message: config.app.env === 'development' ? err.message : 'Terjadi kesalahan pada server'
  });
});

module.exports = app;
