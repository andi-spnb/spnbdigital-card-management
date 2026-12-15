/**
 * SPNBDigital - Card Controller
 * Handler untuk manajemen kartu
 */

const { Card, Batch, ClaimCode, Store, AuditLog, sequelize } = require('../models');
const cardService = require('../services/cardService');
const qrService = require('../services/qrService');
const { ApiError, asyncHandler } = require('../middleware/errorHandler');
const { Op } = require('sequelize');

/**
 * Generate kartu baru
 * POST /api/cards/generate
 */
const generateCards = asyncHandler(async (req, res) => {
  const { quantity, notes } = req.body;
  const user = req.user;

  // Generate cards using service
  const result = await cardService.generateBatch({
    quantity,
    notes,
    createdBy: user.id
  });

  // Log action
  await AuditLog.logAction({
    action: 'CARDS_GENERATED',
    entityType: 'batch',
    entityId: result.batch.id,
    actorType: 'admin',
    actorId: user.id,
    actorName: user.name,
    ipAddress: req.ip,
    details: { quantity, batchNumber: result.batch.batch_number },
    status: 'success'
  });

  res.status(201).json({
    success: true,
    message: `Berhasil membuat ${quantity} kartu`,
    data: {
      batch: result.batch,
      cardsCount: result.cards.length,
      sampleCards: result.cards.slice(0, 5).map(c => ({
        card_id: c.card_id,
        public_token: c.public_token
      }))
    }
  });
});

/**
 * List semua kartu
 * GET /api/cards
 */
const listCards = asyncHandler(async (req, res) => {
  const { 
    page = 1, 
    limit = 20, 
    status, 
    activation_status,
    sales_status,
    batch_id,
    search 
  } = req.query;

  const offset = (page - 1) * limit;
  const where = {};

  // Filters
  if (status === 'active') {
    where.activation_status = 'ACTIVE';
    where.access_status = 'ENABLED';
  } else if (status === 'inactive') {
    where.activation_status = 'UNACTIVATED';
  } else if (status === 'disabled') {
    where.access_status = 'DISABLED';
  }

  if (activation_status) where.activation_status = activation_status;
  if (sales_status) where.sales_status = sales_status;
  if (batch_id) where.batch_id = batch_id;

  if (search) {
    where[Op.or] = [
      { card_id: { [Op.like]: `%${search}%` } },
      { public_token: { [Op.like]: `%${search}%` } }
    ];
  }

  const { count, rows: cards } = await Card.findAndCountAll({
    where,
    include: [
      { model: Batch, as: 'batch', attributes: ['batch_number'] },
      { model: Store, as: 'store', attributes: ['name', 'owner_name'] },
      { model: ClaimCode, as: 'claimCode', attributes: ['code', 'is_used'] }
    ],
    order: [['created_at', 'DESC']],
    limit: parseInt(limit),
    offset
  });

  res.json({
    success: true,
    data: {
      cards,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit)
      }
    }
  });
});

/**
 * Get detail kartu
 * GET /api/cards/:id
 */
const getCard = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const card = await Card.findByPk(id, {
    include: [
      { model: Batch, as: 'batch' },
      { model: Store, as: 'store' },
      { model: ClaimCode, as: 'claimCode' }
    ]
  });

  if (!card) {
    throw ApiError.notFound('Kartu tidak ditemukan');
  }

  res.json({
    success: true,
    data: { card }
  });
});

/**
 * Disable kartu
 * PUT /api/cards/:id/disable
 */
const disableCard = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { reason } = req.body;
  const user = req.user;

  const card = await Card.findByPk(id);
  if (!card) {
    throw ApiError.notFound('Kartu tidak ditemukan');
  }

  if (card.access_status === 'DISABLED') {
    throw ApiError.badRequest('Kartu sudah dinonaktifkan');
  }

  await card.disable(reason);

  await AuditLog.logAction({
    action: 'CARD_DISABLED',
    entityType: 'card',
    entityId: card.id,
    actorType: 'admin',
    actorId: user.id,
    actorName: user.name,
    ipAddress: req.ip,
    details: { cardId: card.card_id, reason },
    status: 'success'
  });

  res.json({
    success: true,
    message: 'Kartu berhasil dinonaktifkan',
    data: { card }
  });
});

/**
 * Enable kartu
 * PUT /api/cards/:id/enable
 */
const enableCard = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const user = req.user;

  const card = await Card.findByPk(id);
  if (!card) {
    throw ApiError.notFound('Kartu tidak ditemukan');
  }

  if (card.access_status === 'ENABLED') {
    throw ApiError.badRequest('Kartu sudah aktif');
  }

  await card.enable();

  await AuditLog.logAction({
    action: 'CARD_ENABLED',
    entityType: 'card',
    entityId: card.id,
    actorType: 'admin',
    actorId: user.id,
    actorName: user.name,
    ipAddress: req.ip,
    details: { cardId: card.card_id },
    status: 'success'
  });

  res.json({
    success: true,
    message: 'Kartu berhasil diaktifkan kembali',
    data: { card }
  });
});

/**
 * Mark card as sold
 * PUT /api/cards/:id/sell
 */
const markAsSold = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { orderId } = req.body;
  const user = req.user;

  const card = await Card.findByPk(id);
  if (!card) {
    throw ApiError.notFound('Kartu tidak ditemukan');
  }

  if (card.sales_status === 'SOLD') {
    throw ApiError.badRequest('Kartu sudah terjual');
  }

  await card.markAsSold(orderId);

  await AuditLog.logAction({
    action: 'CARD_SOLD',
    entityType: 'card',
    entityId: card.id,
    actorType: 'admin',
    actorId: user.id,
    actorName: user.name,
    ipAddress: req.ip,
    details: { cardId: card.card_id, orderId },
    status: 'success'
  });

  res.json({
    success: true,
    message: 'Kartu berhasil ditandai terjual',
    data: { card }
  });
});

/**
 * Get QR code for card
 * GET /api/cards/:id/qr
 */
const getQrCode = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { size = 256, format = 'png' } = req.query;

  const card = await Card.findByPk(id);
  if (!card) {
    throw ApiError.notFound('Kartu tidak ditemukan');
  }

  const qrData = await qrService.generateQrCode(card.public_token, {
    size: parseInt(size),
    format
  });

  if (format === 'svg') {
    res.type('image/svg+xml').send(qrData);
  } else if (format === 'base64') {
    res.json({
      success: true,
      data: { qrCode: qrData }
    });
  } else {
    res.type('image/png').send(qrData);
  }
});

module.exports = {
  generateCards,
  listCards,
  getCard,
  disableCard,
  enableCard,
  markAsSold,
  getQrCode
};
