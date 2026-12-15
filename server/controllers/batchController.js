/**
 * SPNBDigital - Batch Controller
 * Handler untuk manajemen batch
 */

const { Batch, Card, User, ClaimCode } = require('../models');
const qrService = require('../services/qrService');
const config = require('../config/app.config');
const { ApiError, asyncHandler } = require('../middleware/errorHandler');

/**
 * List all batches
 * GET /api/batches
 */
const listBatches = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const offset = (page - 1) * limit;

  const { count, rows: batches } = await Batch.findAndCountAll({
    include: [
      { model: User, as: 'creator', attributes: ['name'] }
    ],
    order: [['created_at', 'DESC']],
    limit: parseInt(limit),
    offset
  });

  // Get card counts for each batch
  const batchesWithCounts = await Promise.all(batches.map(async (batch) => {
    const cardCounts = await Card.findAll({
      where: { batch_id: batch.id },
      attributes: [
        'activation_status',
        [require('sequelize').fn('COUNT', require('sequelize').col('id')), 'count']
      ],
      group: ['activation_status'],
      raw: true
    });

    return {
      ...batch.toJSON(),
      cardCounts: cardCounts.reduce((acc, c) => {
        acc[c.activation_status] = parseInt(c.count);
        return acc;
      }, {})
    };
  }));

  res.json({
    success: true,
    data: {
      batches: batchesWithCounts,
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
 * Get batch detail
 * GET /api/batches/:id
 */
const getBatch = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const batch = await Batch.findByPk(id, {
    include: [
      { model: User, as: 'creator', attributes: ['name'] }
    ]
  });

  if (!batch) {
    throw ApiError.notFound('Batch tidak ditemukan');
  }

  const summary = await batch.getSummary();

  res.json({
    success: true,
    data: { batch: summary }
  });
});

/**
 * Get cards in batch
 * GET /api/batches/:id/cards
 */
const getBatchCards = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { page = 1, limit = 50 } = req.query;
  const offset = (page - 1) * limit;

  const batch = await Batch.findByPk(id);
  if (!batch) {
    throw ApiError.notFound('Batch tidak ditemukan');
  }

  const { count, rows: cards } = await Card.findAndCountAll({
    where: { batch_id: id },
    include: [
      { model: ClaimCode, as: 'claimCode', attributes: ['code', 'is_used'] }
    ],
    order: [['card_id', 'ASC']],
    limit: parseInt(limit),
    offset
  });

  res.json({
    success: true,
    data: {
      batch: {
        id: batch.id,
        batch_number: batch.batch_number
      },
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
 * Download QR codes as ZIP
 * GET /api/batches/:id/qr/download
 */
const downloadQrCodes = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { size = 256 } = req.query;

  const batch = await Batch.findByPk(id);
  if (!batch) {
    throw ApiError.notFound('Batch tidak ditemukan');
  }

  const cards = await Card.findAll({
    where: { batch_id: id },
    attributes: ['card_id', 'public_token']
  });

  if (cards.length === 0) {
    throw ApiError.badRequest('Batch tidak memiliki kartu');
  }

  // Generate ZIP with QR codes
  const zipBuffer = await qrService.generateBatchQrZip(cards, {
    size: parseInt(size),
    baseUrl: config.app.publicUrl
  });

  res.set({
    'Content-Type': 'application/zip',
    'Content-Disposition': `attachment; filename="qr-codes-${batch.batch_number}.zip"`
  });

  res.send(zipBuffer);
});

/**
 * Export NFC URLs as CSV
 * GET /api/batches/:id/nfc/export
 */
const exportNfcUrls = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const batch = await Batch.findByPk(id);
  if (!batch) {
    throw ApiError.notFound('Batch tidak ditemukan');
  }

  const cards = await Card.findAll({
    where: { batch_id: id },
    attributes: ['card_id', 'public_token'],
    order: [['card_id', 'ASC']]
  });

  if (cards.length === 0) {
    throw ApiError.badRequest('Batch tidak memiliki kartu');
  }

  // Generate CSV
  const csvHeader = 'card_id,public_token,nfc_url\n';
  const csvRows = cards.map(card => {
    const url = `${config.app.publicUrl}/c/${card.public_token}`;
    return `${card.card_id},${card.public_token},${url}`;
  }).join('\n');

  const csvContent = csvHeader + csvRows;

  res.set({
    'Content-Type': 'text/csv',
    'Content-Disposition': `attachment; filename="nfc-urls-${batch.batch_number}.csv"`
  });

  res.send(csvContent);
});

module.exports = {
  listBatches,
  getBatch,
  getBatchCards,
  downloadQrCodes,
  exportNfcUrls
};
