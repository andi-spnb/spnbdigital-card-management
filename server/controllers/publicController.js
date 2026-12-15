/**
 * SPNBDigital - Public Controller
 * Handler untuk akses publik (scan QR/NFC)
 */

const { Card, ClaimCode, Store, ManagementToken, AuditLog, sequelize } = require('../models');
const activationService = require('../services/activationService');
const urlValidator = require('../utils/urlValidator');
const config = require('../config/app.config');
const { ApiError, asyncHandler } = require('../middleware/errorHandler');

/**
 * Handle redirect dari QR/NFC scan
 * GET /c/:token
 */
const handleRedirect = asyncHandler(async (req, res) => {
  const { token } = req.params;

  const card = await Card.findByToken(token);

  // Card tidak ditemukan
  if (!card) {
    return res.redirect('/app/kartu-notfound.html');
  }

  // Card disabled
  if (card.access_status === 'DISABLED' || card.access_status === 'REVOKED') {
    return res.redirect('/app/kartu-disabled.html');
  }

  // Card belum diaktivasi - redirect ke halaman aktivasi
  if (card.activation_status === 'UNACTIVATED') {
    return res.redirect(`/aktivasi/${token}`);
  }

  // Card aktif - redirect ke Google Review
  if (card.shouldRedirect() && card.store) {
    // Log scan
    await AuditLog.logAction({
      action: 'CARD_SCANNED',
      entityType: 'card',
      entityId: card.id,
      actorType: 'public',
      ipAddress: req.ip,
      userAgent: req.get('User-Agent'),
      details: { redirectTo: card.store.google_review_url },
      status: 'success'
    });

    return res.redirect(card.store.google_review_url);
  }

  // Fallback
  return res.redirect('/app/kartu-notfound.html');
});

/**
 * Get card info by public token
 * GET /api/public/card/:token
 */
const getCardByToken = asyncHandler(async (req, res) => {
  const { token } = req.params;

  const card = await Card.findByToken(token);

  if (!card) {
    throw ApiError.notFound('Kartu tidak ditemukan');
  }

  // Return limited info for public
  res.json({
    success: true,
    data: {
      card: {
        card_id: card.card_id,
        activation_status: card.activation_status,
        access_status: card.access_status,
        canActivate: card.canBeActivated(),
        store: card.store ? {
          name: card.store.name
        } : null
      }
    }
  });
});

/**
 * Verify claim code
 * GET /api/public/verify-claim/:token/:code
 */
const verifyClaimCode = asyncHandler(async (req, res) => {
  const { token, code } = req.params;

  const card = await Card.findOne({
    where: { public_token: token },
    include: [{ model: ClaimCode, as: 'claimCode' }]
  });

  if (!card) {
    throw ApiError.notFound('Kartu tidak ditemukan');
  }

  if (!card.claimCode) {
    throw ApiError.badRequest('Kartu tidak memiliki kode klaim');
  }

  const verification = await ClaimCode.verifyForCard(code, card.id);

  res.json({
    success: true,
    data: {
      valid: verification.valid,
      error: verification.error,
      message: verification.message
    }
  });
});

/**
 * Activate card
 * POST /api/public/activate
 */
const activateCard = asyncHandler(async (req, res) => {
  const {
    publicToken,
    claimCode,
    storeName,
    ownerName,
    whatsapp,
    googleReviewUrl,
    address
  } = req.body;

  const ipAddress = req.ip;
  const userAgent = req.get('User-Agent');

  // Validate Google Review URL
  const urlValidation = urlValidator.validate(googleReviewUrl);
  if (!urlValidation.valid) {
    throw ApiError.badRequest(urlValidation.message);
  }

  // Activate using service
  const result = await activationService.activate({
    publicToken,
    claimCode,
    storeData: {
      name: storeName,
      owner_name: ownerName,
      whatsapp,
      google_review_url: googleReviewUrl,
      address
    },
    ipAddress,
    userAgent
  });

  res.json({
    success: true,
    message: 'Kartu berhasil diaktivasi',
    data: {
      card: {
        card_id: result.card.card_id
      },
      store: {
        name: result.store.name
      },
      managementToken: result.managementToken.token,
      ownerPortalUrl: `${config.app.publicUrl}/owner/${result.managementToken.token}`
    }
  });
});

module.exports = {
  handleRedirect,
  getCardByToken,
  verifyClaimCode,
  activateCard
};
