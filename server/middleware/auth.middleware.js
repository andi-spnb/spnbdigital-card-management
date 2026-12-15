/**
 * SPNBDigital - Auth Middleware
 * Middleware untuk autentikasi admin
 */

/**
 * Check if user is authenticated via session
 */
const authMiddleware = (req, res, next) => {
  if (req.session && req.session.user) {
    req.user = req.session.user;
    return next();
  }

  return res.status(401).json({
    success: false,
    error: 'UNAUTHORIZED',
    message: 'Silakan login terlebih dahulu'
  });
};

/**
 * Check if user has specific role
 */
const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'UNAUTHORIZED',
        message: 'Silakan login terlebih dahulu'
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: 'FORBIDDEN',
        message: 'Anda tidak memiliki akses untuk fitur ini'
      });
    }

    next();
  };
};

/**
 * Optional auth - attach user if logged in, but don't require it
 */
const optionalAuth = (req, res, next) => {
  if (req.session && req.session.user) {
    req.user = req.session.user;
  }
  next();
};

module.exports = {
  authMiddleware,
  requireRole,
  optionalAuth
};
