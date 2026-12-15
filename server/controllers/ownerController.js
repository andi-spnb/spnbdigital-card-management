/**
 * SPNBDigital - Owner Controller
 * Handler untuk portal pemilik toko
 */

const { ManagementToken, Card, Store, AuditLog } = require('../models');
const urlValidator = require('../utils/urlValidator');
const { ApiError, asyncHandler } = require('../middleware/errorHandler');

/**
 * Verify management token
 * GET /api/owner/verify/:token
 */
const verifyToken = asyncHandler(async (req, res) => {
  const { token } = req.params;

  const result = await ManagementToken.verifyToken(token);

  if (!result.valid) {
    return res.json({
      success: true,
      data: {
        valid: false,
        error: result.error,
        message: result.message
      }
    });
  }

  res.json({
    success: true,
    data: {
      valid: true,
      card: {
        card_id: result.card.card_id,
        activation_status: result.card.activation_status
      },
      store: result.store ? {
        name: result.store.name,
        owner_name: result.store.owner_name
      } : null
    }
  });
});

/**
 * Get store info
 * GET /api/owner/:token/store
 */
const getStoreInfo = asyncHandler(async (req, res) => {
  const { token } = req.params;

  const result = await ManagementToken.verifyToken(token);

  if (!result.valid) {
    throw ApiError.unauthorized(result.message);
  }

  if (!result.store) {
    throw ApiError.notFound('Data toko tidak ditemukan');
  }

  res.json({
    success: true,
    data: {
      store: result.store.toSafeObject()
    }
  });
});

/**
 * Update store info
 * PUT /api/owner/:token/store
 */
const updateStoreInfo = asyncHandler(async (req, res) => {
  const { token } = req.params;
  const { storeName, googleReviewUrl, address } = req.body;

  const result = await ManagementToken.verifyToken(token);

  if (!result.valid) {
    throw ApiError.unauthorized(result.message);
  }

  if (!result.store) {
    throw ApiError.notFound('Data toko tidak ditemukan');
  }

  const store = result.store;
  const changes = {};

  // Update store name
  if (storeName && storeName !== store.name) {
    changes.oldName = store.name;
    changes.newName = storeName;
    store.name = storeName;
  }

  // Update Google Review URL
  if (googleReviewUrl && googleReviewUrl !== store.google_review_url) {
    // Validate URL
    const urlValidation = urlValidator.validate(googleReviewUrl);
    if (!urlValidation.valid) {
      throw ApiError.badRequest(urlValidation.message);
    }

    changes.oldUrl = store.google_review_url;
    changes.newUrl = googleReviewUrl;
    store.google_review_url = googleReviewUrl;
    store.is_verified = false; // Reset verification
  }

  // Update address
  if (address !== undefined && address !== store.address) {
    changes.oldAddress = store.address;
    changes.newAddress = address;
    store.address = address;
  }

  await store.save();

  // Log action
  await AuditLog.logAction({
    action: 'STORE_UPDATED_BY_OWNER',
    entityType: 'store',
    entityId: store.id,
    actorType: 'owner',
    actorName: store.owner_name,
    ipAddress: req.ip,
    userAgent: req.get('User-Agent'),
    details: changes,
    status: 'success'
  });

  res.json({
    success: true,
    message: 'Data toko berhasil diperbarui',
    data: {
      store: store.toSafeObject()
    }
  });
});

/**
 * Get card info
 * GET /api/owner/:token/card
 */
const getCardInfo = asyncHandler(async (req, res) => {
  const { token } = req.params;

  const result = await ManagementToken.verifyToken(token);

  if (!result.valid) {
    throw ApiError.unauthorized(result.message);
  }

  res.json({
    success: true,
    data: {
      card: {
        card_id: result.card.card_id,
        activation_status: result.card.activation_status,
        access_status: result.card.access_status,
        activated_at: result.card.activated_at
      }
    }
  });
});

module.exports = {
  verifyToken,
  getStoreInfo,
  updateStoreInfo,
  getCardInfo
};
