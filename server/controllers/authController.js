/**
 * SPNBDigital - Auth Controller
 * Handler untuk autentikasi admin
 */

const { User, AuditLog } = require('../models');
const config = require('../config/app.config');
const { ApiError, asyncHandler } = require('../middleware/errorHandler');

/**
 * Login admin
 * POST /api/auth/login
 */
const login = asyncHandler(async (req, res) => {
  const { username, password, authCode } = req.body;
  const ipAddress = req.ip;
  const userAgent = req.get('User-Agent');

  // Find user
  const user = await User.findByUsername(username);
  if (!user) {
    await AuditLog.logAction({
      action: 'LOGIN_FAILED',
      entityType: 'user',
      actorType: 'public',
      actorName: username,
      ipAddress,
      userAgent,
      status: 'failed',
      errorMessage: 'User tidak ditemukan'
    });
    throw ApiError.unauthorized('Username atau password salah');
  }

  // Check if user is active
  if (!user.is_active) {
    throw ApiError.forbidden('Akun Anda dinonaktifkan');
  }

  // Verify password
  const isValidPassword = await user.verifyPassword(password);
  if (!isValidPassword) {
    await AuditLog.logAction({
      action: 'LOGIN_FAILED',
      entityType: 'user',
      entityId: user.id,
      actorType: 'public',
      actorName: username,
      ipAddress,
      userAgent,
      status: 'failed',
      errorMessage: 'Password salah'
    });
    throw ApiError.unauthorized('Username atau password salah');
  }

  // Verify auth code if required
  if (config.security.adminAuthCode && config.security.adminAuthCode !== 'CHANGE-ME') {
    if (!authCode || authCode !== config.security.adminAuthCode) {
      await AuditLog.logAction({
        action: 'LOGIN_FAILED',
        entityType: 'user',
        entityId: user.id,
        actorType: 'public',
        actorName: username,
        ipAddress,
        userAgent,
        status: 'failed',
        errorMessage: 'Kode otorisasi salah'
      });
      throw ApiError.unauthorized('Kode otorisasi tidak valid');
    }
  }

  // Update last login
  user.last_login_at = new Date();
  await user.save();

  // Set session
  req.session.user = user.toSafeObject();

  // Log success
  await AuditLog.logAction({
    action: 'LOGIN_SUCCESS',
    entityType: 'user',
    entityId: user.id,
    actorType: 'admin',
    actorId: user.id,
    actorName: user.name,
    ipAddress,
    userAgent,
    status: 'success'
  });

  res.json({
    success: true,
    message: 'Login berhasil',
    data: {
      user: user.toSafeObject()
    }
  });
});

/**
 * Logout admin
 * POST /api/auth/logout
 */
const logout = asyncHandler(async (req, res) => {
  const user = req.session.user;

  if (user) {
    await AuditLog.logAction({
      action: 'LOGOUT',
      entityType: 'user',
      entityId: user.id,
      actorType: 'admin',
      actorId: user.id,
      actorName: user.name,
      ipAddress: req.ip,
      status: 'success'
    });
  }

  req.session.destroy((err) => {
    if (err) {
      console.error('Session destroy error:', err);
    }
  });

  res.json({
    success: true,
    message: 'Logout berhasil'
  });
});

/**
 * Get current user
 * GET /api/auth/me
 */
const getCurrentUser = asyncHandler(async (req, res) => {
  if (!req.session.user) {
    return res.json({
      success: true,
      data: { user: null }
    });
  }

  // Get fresh user data
  const user = await User.findByPk(req.session.user.id);
  if (!user || !user.is_active) {
    req.session.destroy();
    return res.json({
      success: true,
      data: { user: null }
    });
  }

  res.json({
    success: true,
    data: { user: user.toSafeObject() }
  });
});

/**
 * Verify authorization code
 * POST /api/auth/verify-code
 */
const verifyAuthCode = asyncHandler(async (req, res) => {
  const { authCode } = req.body;

  const isValid = authCode === config.security.adminAuthCode;

  res.json({
    success: true,
    data: { valid: isValid }
  });
});

module.exports = {
  login,
  logout,
  getCurrentUser,
  verifyAuthCode
};
