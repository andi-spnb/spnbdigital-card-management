/**
 * SPNBDigital - Store Controller
 * Handler untuk manajemen toko
 */

const { Store, Card } = require('../models');
const { ApiError, asyncHandler } = require('../middleware/errorHandler');
const { Op } = require('sequelize');

/**
 * List all stores
 * GET /api/stores
 */
const listStores = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, search } = req.query;
  const offset = (page - 1) * limit;

  const where = {};
  if (search) {
    where[Op.or] = [
      { name: { [Op.like]: `%${search}%` } },
      { owner_name: { [Op.like]: `%${search}%` } },
      { whatsapp: { [Op.like]: `%${search}%` } }
    ];
  }

  const { count, rows: stores } = await Store.findAndCountAll({
    where,
    order: [['created_at', 'DESC']],
    limit: parseInt(limit),
    offset
  });

  // Get card count for each store
  const storesWithCardCount = await Promise.all(stores.map(async (store) => {
    const cardCount = await Card.count({ where: { store_id: store.id } });
    return {
      ...store.toSafeObject(),
      cardCount
    };
  }));

  res.json({
    success: true,
    data: {
      stores: storesWithCardCount,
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
 * Get store detail
 * GET /api/stores/:id
 */
const getStore = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const store = await Store.findByPk(id);
  if (!store) {
    throw ApiError.notFound('Toko tidak ditemukan');
  }

  const cardCount = await Card.count({ where: { store_id: id } });

  res.json({
    success: true,
    data: {
      store: {
        ...store.toSafeObject(),
        cardCount
      }
    }
  });
});

/**
 * Update store
 * PUT /api/stores/:id
 */
const updateStore = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, owner_name, whatsapp, address, google_review_url, is_verified } = req.body;

  const store = await Store.findByPk(id);
  if (!store) {
    throw ApiError.notFound('Toko tidak ditemukan');
  }

  // Update fields
  if (name) store.name = name;
  if (owner_name) store.owner_name = owner_name;
  if (whatsapp) store.whatsapp = whatsapp;
  if (address !== undefined) store.address = address;
  if (google_review_url) {
    store.google_review_url = google_review_url;
    store.is_verified = false; // Reset verification
  }
  if (is_verified !== undefined) store.is_verified = is_verified;

  await store.save();

  res.json({
    success: true,
    message: 'Data toko berhasil diperbarui',
    data: { store: store.toSafeObject() }
  });
});

/**
 * Get cards for store
 * GET /api/stores/:id/cards
 */
const getStoreCards = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { page = 1, limit = 20 } = req.query;
  const offset = (page - 1) * limit;

  const store = await Store.findByPk(id);
  if (!store) {
    throw ApiError.notFound('Toko tidak ditemukan');
  }

  const { count, rows: cards } = await Card.findAndCountAll({
    where: { store_id: id },
    order: [['activated_at', 'DESC']],
    limit: parseInt(limit),
    offset
  });

  res.json({
    success: true,
    data: {
      store: { id: store.id, name: store.name },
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

module.exports = {
  listStores,
  getStore,
  updateStore,
  getStoreCards
};
