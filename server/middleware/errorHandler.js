/**
 * SPNBDigital - Error Handler Middleware
 * Penanganan error terpusat
 */

/**
 * Custom API Error class
 */
class ApiError extends Error {
  constructor(statusCode, code, message, details = null) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }

  static badRequest(message, details = null) {
    return new ApiError(400, 'BAD_REQUEST', message, details);
  }

  static unauthorized(message = 'Tidak memiliki akses') {
    return new ApiError(401, 'UNAUTHORIZED', message);
  }

  static forbidden(message = 'Akses ditolak') {
    return new ApiError(403, 'FORBIDDEN', message);
  }

  static notFound(message = 'Data tidak ditemukan') {
    return new ApiError(404, 'NOT_FOUND', message);
  }

  static conflict(message = 'Data sudah ada') {
    return new ApiError(409, 'CONFLICT', message);
  }

  static tooManyRequests(message = 'Terlalu banyak permintaan') {
    return new ApiError(429, 'TOO_MANY_REQUESTS', message);
  }

  static internal(message = 'Terjadi kesalahan pada server') {
    return new ApiError(500, 'INTERNAL_ERROR', message);
  }
}

/**
 * Async handler wrapper
 * Menangkap error dari async functions
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

/**
 * Global error handler middleware
 */
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // ApiError bawaan aplikasi (contoh: 401 kredensial salah, 403 forbidden)
  // Message-nya aman untuk ditampilkan ke klien karena memang disusun
  // untuk user, bukan stack trace.
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.code,
      message: err.message,
      details: err.details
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

  // Sequelize foreign key error
  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({
      success: false,
      error: 'REFERENCE_ERROR',
      message: 'Data yang direferensikan tidak ditemukan'
    });
  }

  // Default error
  const statusCode = err.statusCode || 500;
  const isProduction = process.env.NODE_ENV === 'production';

  res.status(statusCode).json({
    success: false,
    error: 'INTERNAL_ERROR',
    message: isProduction ? 'Terjadi kesalahan pada server' : err.message
  });
};

module.exports = {
  ApiError,
  asyncHandler,
  errorHandler
};
