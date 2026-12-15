/**
 * SPNBDigital - Order Controller
 * Controller untuk manajemen pesanan
 */

const { Order, Card, User, sequelize } = require('../models');
const { Op } = require('sequelize');
const AuditService = require('../services/auditService');

/**
 * Get all orders with pagination
 */
exports.getOrders = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      payment_status,
      search,
      sortBy = 'created_at',
      sortOrder = 'DESC'
    } = req.query;

    const offset = (page - 1) * limit;
    const where = {};

    // Filter by status
    if (status) {
      where.status = status;
    }

    // Filter by payment status
    if (payment_status) {
      where.payment_status = payment_status;
    }

    // Search by order number or customer name
    if (search) {
      where[Op.or] = [
        { order_number: { [Op.like]: `%${search}%` } },
        { customer_name: { [Op.like]: `%${search}%` } },
        { customer_whatsapp: { [Op.like]: `%${search}%` } }
      ];
    }

    const { count, rows: orders } = await Order.findAndCountAll({
      where,
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'username', 'name']
        }
      ],
      order: [[sortBy, sortOrder]],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    // Get card counts for each order
    const ordersWithCounts = await Promise.all(orders.map(async (order) => {
      const cardCount = await Card.count({ where: { order_id: order.id } });
      return {
        ...order.toJSON(),
        card_count: cardCount
      };
    }));

    res.json({
      success: true,
      data: {
        orders: ordersWithCounts,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    console.error('Error getting orders:', error);
    res.status(500).json({
      success: false,
      error: 'SERVER_ERROR',
      message: 'Gagal memuat daftar pesanan'
    });
  }
};

/**
 * Get single order by ID
 */
exports.getOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findByPk(id, {
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'username', 'name']
        }
      ]
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'NOT_FOUND',
        message: 'Pesanan tidak ditemukan'
      });
    }

    // Get assigned cards
    const cards = await Card.findAll({
      where: { order_id: order.id },
      attributes: ['id', 'card_id', 'public_token', 'sales_status', 'activation_status', 'access_status']
    });

    res.json({
      success: true,
      data: {
        order: {
          ...order.toJSON(),
          cards
        }
      }
    });
  } catch (error) {
    console.error('Error getting order:', error);
    res.status(500).json({
      success: false,
      error: 'SERVER_ERROR',
      message: 'Gagal memuat detail pesanan'
    });
  }
};

/**
 * Create new order
 */
exports.createOrder = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const {
      customer_name,
      customer_whatsapp,
      customer_email,
      quantity,
      unit_price,
      shipping_address,
      notes,
      card_ids // Optional: assign existing cards to order
    } = req.body;

    // Validate required fields
    if (!customer_name || !customer_whatsapp || !quantity || !unit_price) {
      return res.status(400).json({
        success: false,
        error: 'VALIDATION_ERROR',
        message: 'Nama pelanggan, WhatsApp, jumlah, dan harga satuan wajib diisi'
      });
    }

    // Calculate total price
    const total_price = quantity * unit_price;

    // Generate order number
    const order_number = Order.generateOrderNumber();

    // Create order
    const order = await Order.create({
      order_number,
      customer_name,
      customer_whatsapp,
      customer_email,
      quantity,
      unit_price,
      total_price,
      shipping_address,
      notes,
      created_by: req.user.id,
      status: 'pending',
      payment_status: 'unpaid'
    }, { transaction });

    // If card_ids provided, assign cards to order
    let assignedCards = [];
    if (card_ids && card_ids.length > 0) {
      // Verify all cards exist and are in STOCK
      const cards = await Card.findAll({
        where: {
          id: { [Op.in]: card_ids },
          sales_status: 'STOCK'
        },
        transaction
      });

      if (cards.length !== card_ids.length) {
        await transaction.rollback();
        return res.status(400).json({
          success: false,
          error: 'INVALID_CARDS',
          message: 'Beberapa kartu tidak valid atau sudah terjual'
        });
      }

      // Assign cards to order and mark as sold
      for (const card of cards) {
        await card.markAsSold(order.id);
        assignedCards.push(card);
      }
    }

    await transaction.commit();

    // Audit log
    await AuditService.log({
      action: 'order_created',
      entity_type: 'order',
      entity_id: order.id,
      user_id: req.user.id,
      details: {
        order_number,
        customer_name,
        quantity,
        total_price,
        assigned_cards: assignedCards.length
      }
    });

    res.status(201).json({
      success: true,
      message: 'Pesanan berhasil dibuat',
      data: {
        order: {
          ...order.toJSON(),
          cards: assignedCards
        }
      }
    });
  } catch (error) {
    await transaction.rollback();
    console.error('Error creating order:', error);
    res.status(500).json({
      success: false,
      error: 'SERVER_ERROR',
      message: 'Gagal membuat pesanan'
    });
  }
};

/**
 * Update order
 */
exports.updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      customer_name,
      customer_whatsapp,
      customer_email,
      shipping_address,
      notes
    } = req.body;

    const order = await Order.findByPk(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'NOT_FOUND',
        message: 'Pesanan tidak ditemukan'
      });
    }

    // Only allow update if order is not completed or cancelled
    if (['completed', 'cancelled'].includes(order.status)) {
      return res.status(400).json({
        success: false,
        error: 'INVALID_STATUS',
        message: 'Pesanan yang sudah selesai atau dibatalkan tidak dapat diubah'
      });
    }

    // Update fields
    if (customer_name) order.customer_name = customer_name;
    if (customer_whatsapp) order.customer_whatsapp = customer_whatsapp;
    if (customer_email !== undefined) order.customer_email = customer_email;
    if (shipping_address !== undefined) order.shipping_address = shipping_address;
    if (notes !== undefined) order.notes = notes;

    await order.save();

    // Audit log
    await AuditService.log({
      action: 'order_updated',
      entity_type: 'order',
      entity_id: order.id,
      user_id: req.user.id,
      details: { order_number: order.order_number }
    });

    res.json({
      success: true,
      message: 'Pesanan berhasil diperbarui',
      data: { order }
    });
  } catch (error) {
    console.error('Error updating order:', error);
    res.status(500).json({
      success: false,
      error: 'SERVER_ERROR',
      message: 'Gagal memperbarui pesanan'
    });
  }
};

/**
 * Update order status
 */
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'paid', 'processing', 'shipped', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'INVALID_STATUS',
        message: 'Status tidak valid'
      });
    }

    const order = await Order.findByPk(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'NOT_FOUND',
        message: 'Pesanan tidak ditemukan'
      });
    }

    const oldStatus = order.status;

    // Update status based on action
    switch (status) {
      case 'paid':
        await order.markAsPaid();
        break;
      case 'shipped':
        await order.markAsShipped();
        break;
      case 'completed':
        await order.markAsCompleted();
        break;
      case 'cancelled':
        await order.cancel();
        // Return cards to stock if cancelled
        await Card.update(
          { sales_status: 'STOCK', order_id: null, sold_at: null },
          { where: { order_id: order.id } }
        );
        break;
      default:
        order.status = status;
        await order.save();
    }

    // Audit log
    await AuditService.log({
      action: 'order_status_changed',
      entity_type: 'order',
      entity_id: order.id,
      user_id: req.user.id,
      details: {
        order_number: order.order_number,
        old_status: oldStatus,
        new_status: status
      }
    });

    res.json({
      success: true,
      message: `Status pesanan diubah menjadi ${status}`,
      data: { order }
    });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({
      success: false,
      error: 'SERVER_ERROR',
      message: 'Gagal mengubah status pesanan'
    });
  }
};

/**
 * Assign cards to order
 */
exports.assignCards = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const { id } = req.params;
    const { card_ids } = req.body;

    if (!card_ids || !Array.isArray(card_ids) || card_ids.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'VALIDATION_ERROR',
        message: 'Daftar ID kartu wajib diisi'
      });
    }

    const order = await Order.findByPk(id, { transaction });

    if (!order) {
      await transaction.rollback();
      return res.status(404).json({
        success: false,
        error: 'NOT_FOUND',
        message: 'Pesanan tidak ditemukan'
      });
    }

    // Verify all cards exist and are in STOCK
    const cards = await Card.findAll({
      where: {
        id: { [Op.in]: card_ids },
        sales_status: 'STOCK'
      },
      transaction
    });

    if (cards.length !== card_ids.length) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        error: 'INVALID_CARDS',
        message: 'Beberapa kartu tidak valid atau sudah terjual'
      });
    }

    // Assign cards to order
    const assignedCards = [];
    for (const card of cards) {
      card.order_id = order.id;
      card.sales_status = 'SOLD';
      card.sold_at = new Date();
      await card.save({ transaction });
      assignedCards.push(card);
    }

    await transaction.commit();

    // Audit log
    await AuditService.log({
      action: 'cards_assigned_to_order',
      entity_type: 'order',
      entity_id: order.id,
      user_id: req.user.id,
      details: {
        order_number: order.order_number,
        card_count: assignedCards.length,
        card_ids: assignedCards.map(c => c.card_id)
      }
    });

    res.json({
      success: true,
      message: `${assignedCards.length} kartu berhasil dihubungkan ke pesanan`,
      data: {
        order,
        assigned_cards: assignedCards
      }
    });
  } catch (error) {
    await transaction.rollback();
    console.error('Error assigning cards:', error);
    res.status(500).json({
      success: false,
      error: 'SERVER_ERROR',
      message: 'Gagal menghubungkan kartu ke pesanan'
    });
  }
};

/**
 * Get order statistics
 */
exports.getOrderStats = async (req, res) => {
  try {
    const totalOrders = await Order.count();
    const pendingOrders = await Order.count({ where: { status: 'pending' } });
    const processingOrders = await Order.count({ where: { status: 'processing' } });
    const completedOrders = await Order.count({ where: { status: 'completed' } });
    const cancelledOrders = await Order.count({ where: { status: 'cancelled' } });

    // Revenue stats
    const totalRevenue = await Order.sum('total_price', {
      where: { payment_status: 'paid' }
    }) || 0;

    const pendingPayment = await Order.sum('total_price', {
      where: { payment_status: 'unpaid', status: { [Op.ne]: 'cancelled' } }
    }) || 0;

    res.json({
      success: true,
      data: {
        orders: {
          total: totalOrders,
          pending: pendingOrders,
          processing: processingOrders,
          completed: completedOrders,
          cancelled: cancelledOrders
        },
        revenue: {
          total: parseFloat(totalRevenue),
          pending: parseFloat(pendingPayment)
        }
      }
    });
  } catch (error) {
    console.error('Error getting order stats:', error);
    res.status(500).json({
      success: false,
      error: 'SERVER_ERROR',
      message: 'Gagal memuat statistik pesanan'
    });
  }
};
