/**
 * SPNBDigital - Validation Middleware
 * Validasi input menggunakan express-validator
 */

const { body, param, query, validationResult } = require('express-validator');

/**
 * Handle validation errors
 */
const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: 'VALIDATION_ERROR',
      message: 'Data tidak valid',
      details: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  next();
};

/**
 * Validate login request
 */
const validateLogin = [
  body('username')
    .trim()
    .notEmpty().withMessage('Username wajib diisi')
    .isLength({ min: 3, max: 50 }).withMessage('Username harus 3-50 karakter'),
  body('password')
    .notEmpty().withMessage('Password wajib diisi')
    .isLength({ min: 6 }).withMessage('Password minimal 6 karakter'),
  body('authCode')
    .optional()
    .trim(),
  handleValidation
];

/**
 * Validate card generation request
 */
const validateGenerateCards = [
  body('quantity')
    .isInt({ min: 1, max: 1000 }).withMessage('Jumlah kartu harus 1-1000'),
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Catatan maksimal 500 karakter'),
  handleValidation
];

/**
 * Validate card activation request
 */
const validateActivation = [
  body('publicToken')
    .trim()
    .notEmpty().withMessage('Token kartu wajib diisi'),
  body('claimCode')
    .trim()
    .notEmpty().withMessage('Kode klaim wajib diisi')
    .isLength({ min: 6, max: 10 }).withMessage('Kode klaim harus 6-10 karakter'),
  body('storeName')
    .trim()
    .notEmpty().withMessage('Nama toko wajib diisi')
    .isLength({ min: 2, max: 100 }).withMessage('Nama toko harus 2-100 karakter'),
  body('ownerName')
    .trim()
    .notEmpty().withMessage('Nama pemilik wajib diisi')
    .isLength({ min: 2, max: 100 }).withMessage('Nama pemilik harus 2-100 karakter'),
  body('whatsapp')
    .trim()
    .notEmpty().withMessage('Nomor WhatsApp wajib diisi')
    .matches(/^[0-9+\-\s]+$/).withMessage('Format nomor WhatsApp tidak valid'),
  body('googleReviewUrl')
    .trim()
    .notEmpty().withMessage('URL Google Review wajib diisi')
    .isURL().withMessage('Format URL tidak valid'),
  body('address')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Alamat maksimal 500 karakter'),
  handleValidation
];

/**
 * Validate owner portal update
 */
const validateOwnerUpdate = [
  body('storeName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 }).withMessage('Nama toko harus 2-100 karakter'),
  body('googleReviewUrl')
    .optional()
    .trim()
    .isURL().withMessage('Format URL tidak valid'),
  body('address')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Alamat maksimal 500 karakter'),
  handleValidation
];

/**
 * Validate pagination params
 */
const validatePagination = [
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page harus minimal 1'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit harus 1-100'),
  handleValidation
];

/**
 * Validate ID parameter
 */
const validateId = [
  param('id')
    .isInt({ min: 1 }).withMessage('ID tidak valid'),
  handleValidation
];

/**
 * Validate token parameter
 */
const validateToken = [
  param('token')
    .trim()
    .notEmpty().withMessage('Token wajib diisi')
    .isLength({ min: 6, max: 50 }).withMessage('Token tidak valid'),
  handleValidation
];

module.exports = {
  handleValidation,
  validateLogin,
  validateGenerateCards,
  validateActivation,
  validateOwnerUpdate,
  validatePagination,
  validateId,
  validateToken
};
