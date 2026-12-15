/**
 * SPNBDigital - Card Service
 * Business logic untuk pembuatan kartu
 */

const { Card, Batch, ClaimCode, sequelize } = require('../models');
const tokenGenerator = require('../utils/tokenGenerator');
const config = require('../config/app.config');

/**
 * Generate batch kartu baru
 * @param {Object} params
 * @param {number} params.quantity - Jumlah kartu
 * @param {string} params.notes - Catatan batch
 * @param {number} params.createdBy - User ID pembuat
 * @returns {Object} { batch, cards }
 */
const generateBatch = async ({ quantity, notes, createdBy }) => {
  const transaction = await sequelize.transaction();

  try {
    // Generate batch number
    const batchNumber = Batch.generateBatchNumber();

    // Create batch record
    const batch = await Batch.create({
      batch_number: batchNumber,
      quantity,
      created_by: createdBy,
      notes,
      status: 'completed'
    }, { transaction });

    // Get last card number for sequential ID
    const lastCard = await Card.findOne({
      order: [['id', 'DESC']],
      attributes: ['id'],
      transaction
    });
    const startNumber = (lastCard?.id || 0) + 1;

    // Generate cards
    const cards = [];
    const claimCodes = [];

    for (let i = 0; i < quantity; i++) {
      const cardNumber = startNumber + i;
      const cardId = tokenGenerator.generateCardId(cardNumber);
      const publicToken = tokenGenerator.generatePublicToken();
      const claimCode = tokenGenerator.generateClaimCode();

      cards.push({
        card_id: cardId,
        public_token: publicToken,
        batch_id: batch.id,
        sales_status: 'STOCK',
        activation_status: 'UNACTIVATED',
        access_status: 'ENABLED',
        qr_status: 'GENERATED',
        nfc_status: 'URL_READY'
      });

      claimCodes.push({
        code: claimCode,
        cardIndex: i // Temporary for mapping
      });
    }

    // Bulk create cards
    const createdCards = await Card.bulkCreate(cards, { 
      transaction,
      returning: true 
    });

    // Create claim codes with card IDs
    const claimCodeRecords = claimCodes.map((cc, index) => ({
      card_id: createdCards[index].id,
      code: cc.code,
      is_used: false
    }));

    await ClaimCode.bulkCreate(claimCodeRecords, { transaction });

    await transaction.commit();

    // Return with claim codes
    const cardsWithCodes = createdCards.map((card, index) => ({
      ...card.toJSON(),
      claimCode: claimCodes[index].code
    }));

    return {
      batch,
      cards: cardsWithCodes
    };

  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

/**
 * Get card with all relations
 * @param {number} cardId
 * @returns {Object} Card with relations
 */
const getCardWithRelations = async (cardId) => {
  return Card.findByPk(cardId, {
    include: [
      { model: Batch, as: 'batch' },
      { model: ClaimCode, as: 'claimCode' },
      { model: require('../models').Store, as: 'store' }
    ]
  });
};

/**
 * Check if card_id is unique
 * @param {string} cardId
 * @returns {boolean}
 */
const isCardIdUnique = async (cardId) => {
  const existing = await Card.findOne({ where: { card_id: cardId } });
  return !existing;
};

/**
 * Check if public_token is unique
 * @param {string} token
 * @returns {boolean}
 */
const isPublicTokenUnique = async (token) => {
  const existing = await Card.findOne({ where: { public_token: token } });
  return !existing;
};

module.exports = {
  generateBatch,
  getCardWithRelations,
  isCardIdUnique,
  isPublicTokenUnique
};
