/**
 * SPNBDigital - Order Model
 * Model untuk pesanan kartu
 */

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Order = sequelize.define('Order', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    order_number: {
      type: DataTypes.STRING(30),
      allowNull: false,
      unique: true
    },
    customer_name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    customer_whatsapp: {
      type: DataTypes.STRING(20),
      allowNull: false
    },
    customer_email: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1
      }
    },
    unit_price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    total_price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('pending', 'paid', 'processing', 'shipped', 'completed', 'cancelled'),
      defaultValue: 'pending'
    },
    payment_status: {
      type: DataTypes.ENUM('unpaid', 'partial', 'paid', 'refunded'),
      defaultValue: 'unpaid'
    },
    shipping_address: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    created_by: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    paid_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    shipped_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    completed_at: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    tableName: 'orders',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      { fields: ['order_number'], unique: true },
      { fields: ['status'] },
      { fields: ['customer_whatsapp'] }
    ]
  });

  // Class method: Generate order number
  Order.generateOrderNumber = function() {
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `ORD-${dateStr}-${random}`;
  };

  // Instance method: Mark as paid
  Order.prototype.markAsPaid = async function() {
    this.payment_status = 'paid';
    this.paid_at = new Date();
    if (this.status === 'pending') {
      this.status = 'processing';
    }
    await this.save();
    return this;
  };

  // Instance method: Mark as shipped
  Order.prototype.markAsShipped = async function() {
    this.status = 'shipped';
    this.shipped_at = new Date();
    await this.save();
    return this;
  };

  // Instance method: Mark as completed
  Order.prototype.markAsCompleted = async function() {
    this.status = 'completed';
    this.completed_at = new Date();
    await this.save();
    return this;
  };

  // Instance method: Cancel order
  Order.prototype.cancel = async function() {
    this.status = 'cancelled';
    await this.save();
    return this;
  };

  // Instance method: Get assigned cards
  Order.prototype.getAssignedCards = async function() {
    const Card = sequelize.models.Card;
    return Card.findAll({
      where: { order_id: this.id }
    });
  };

  return Order;
};
