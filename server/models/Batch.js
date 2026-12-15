/**
 * SPNBDigital - Batch Model
 * Model untuk batch produksi kartu
 */

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Batch = sequelize.define('Batch', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    batch_number: {
      type: DataTypes.STRING(30),
      allowNull: false,
      unique: true
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
        max: 10000
      }
    },
    created_by: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM('completed', 'partial', 'failed'),
      defaultValue: 'completed'
    }
  }, {
    tableName: 'batches',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  // Class method: Generate batch number
  Batch.generateBatchNumber = function() {
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
    const timeStr = now.toISOString().slice(11, 19).replace(/:/g, '');
    return `BTH-${dateStr}-${timeStr.slice(0, 4)}`;
  };

  // Instance method: Get summary
  Batch.prototype.getSummary = async function() {
    const Card = sequelize.models.Card;
    
    const stats = await Card.findAll({
      where: { batch_id: this.id },
      attributes: [
        'sales_status',
        'activation_status',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: ['sales_status', 'activation_status'],
      raw: true
    });

    return {
      id: this.id,
      batch_number: this.batch_number,
      quantity: this.quantity,
      created_at: this.created_at,
      stats
    };
  };

  return Batch;
};
