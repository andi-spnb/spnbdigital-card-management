/**
 * SPNBDigital - Response Helper Utility
 * Standarisasi format response API
 */

/**
 * Success response
 * @param {Object} res - Express response object
 * @param {Object} data - Response data
 * @param {string} message - Success message
 * @param {number} statusCode - HTTP status code
 */
const success = (res, data = null, message = 'Berhasil', statusCode = 200) => {
  const response = {
    success: true,
    message
  };

  if (data !== null) {
    response.data = data;
  }

  return res.status(statusCode).json(response);
};

/**
 * Created response (201)
 * @param {Object} res
 * @param {Object} data
 * @param {string} message
 */
const created = (res, data = null, message = 'Data berhasil dibuat') => {
  return success(res, data, message, 201);
};

/**
 * Error response
 * @param {Object} res
 * @param {string} code - Error code
 * @param {string} message - Error message
 * @param {number} statusCode - HTTP status code
 * @param {Object} details - Additional error details
 */
const error = (res, code, message, statusCode = 400, details = null) => {
  const response = {
    success: false,
    error: code,
    message
  };

  if (details !== null) {
    response.details = details;
  }

  return res.status(statusCode).json(response);
};

/**
 * Not found response (404)
 * @param {Object} res
 * @param {string} message
 */
const notFound = (res, message = 'Data tidak ditemukan') => {
  return error(res, 'NOT_FOUND', message, 404);
};

/**
 * Unauthorized response (401)
 * @param {Object} res
 * @param {string} message
 */
const unauthorized = (res, message = 'Silakan login terlebih dahulu') => {
  return error(res, 'UNAUTHORIZED', message, 401);
};

/**
 * Forbidden response (403)
 * @param {Object} res
 * @param {string} message
 */
const forbidden = (res, message = 'Akses ditolak') => {
  return error(res, 'FORBIDDEN', message, 403);
};

/**
 * Validation error response (400)
 * @param {Object} res
 * @param {Array} errors - Validation errors
 */
const validationError = (res, errors) => {
  return error(res, 'VALIDATION_ERROR', 'Data tidak valid', 400, errors);
};

/**
 * Server error response (500)
 * @param {Object} res
 * @param {string} message
 */
const serverError = (res, message = 'Terjadi kesalahan pada server') => {
  return error(res, 'INTERNAL_ERROR', message, 500);
};

/**
 * Paginated response
 * @param {Object} res
 * @param {Array} items - Data items
 * @param {Object} pagination - Pagination info
 * @param {string} message
 */
const paginated = (res, items, pagination, message = 'Berhasil') => {
  return success(res, {
    items,
    pagination: {
      total: pagination.total,
      page: pagination.page,
      limit: pagination.limit,
      totalPages: Math.ceil(pagination.total / pagination.limit),
      hasMore: pagination.page < Math.ceil(pagination.total / pagination.limit)
    }
  }, message);
};

module.exports = {
  success,
  created,
  error,
  notFound,
  unauthorized,
  forbidden,
  validationError,
  serverError,
  paginated
};
