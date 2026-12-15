/**
 * SPNBDigital - Activation Service
 * Business logic untuk aktivasi kartu
 */

const { Card, ClaimCode, Store, ManagementToken, AuditLog, sequelize } = require('../models');

/**
 * Aktivasi kartu oleh pelanggan
 * @param {Object} params
 * @param {string} params.publicToken - Token publik kartu
 * @param {string} params.claimCode - Kode klaim
 * @param {Object} params.storeData - Data toko
 * @param {string} params.ipAddress - IP address
 * @param {string} params.userAgent - User agent
 * @returns {Object} { card, store, managementToken }
 */
const activate = async ({ publicToken, claimCode, storeData, ipAddress, userAgent }) => {
  const transaction = await sequelize.transaction();

  try {
    // Find card by public token
    const card = await Card.findOne({
      where: { public_token: publicToken },
      include: [{ model: ClaimCode, as: 'claimCode' }],
      transaction,
      lock: transaction.LOCK.UPDATE // Lock row untuk prevent race condition
    });

    if (!card) {
      throw new Error('CARD_NOT_FOUND:Kartu tidak ditemukan');
    }

    // Check if card can be activated
    if (!card.canBeActivated()) {
      if (card.activation_status === 'ACTIVE') {
        throw new Error('CARD_ALREADY_ACTIVE:Kartu sudah diaktivasi');
      }
      if (card.access_status === 'DISABLED') {
        throw new Error('CARD_DISABLED:Kartu dinonaktifkan');
      }
      throw new Error('CARD_CANNOT_ACTIVATE:Kartu tidak dapat diaktivasi');
    }

    // Verify claim code
    if (!card.claimCode) {
      throw new Error('NO_CLAIM_CODE:Kartu tidak memiliki kode klaim');
    }

    const codeVerification = await ClaimCode.verifyForCard(claimCode, card.id);
    if (!codeVerification.valid) {
      // Log failed attempt
      await AuditLog.logAction({
        action: 'ACTIVATION_FAILED',
        entityType: 'card',
        entityId: card.id,
        actorType: 'public',
        ipAddress,
        userAgent,
        details: { error: codeVerification.error, providedCode: claimCode },
        status: 'failed',
        errorMessage: codeVerification.message
      });

      throw new Error(`${codeVerification.error}:${codeVerification.message}`);
    }

    // Create store
    const store = await Store.create(storeData, { transaction });

    // Activate card
    card.store_id = store.id;
    card.activation_status = 'ACTIVE';
    card.activated_at = new Date();
    await card.save({ transaction });

    // Mark claim code as used
    await card.claimCode.markAsUsed(ipAddress);
    await card.claimCode.save({ transaction });

    // Generate management token
    const managementToken = await ManagementToken.createForCard(card.id);

    // Log success
    await AuditLog.logAction({
      action: 'CARD_ACTIVATED',
      entityType: 'card',
      entityId: card.id,
      actorType: 'public',
      actorName: storeData.owner_name,
      ipAddress,
      userAgent,
      details: {
        cardId: card.card_id,
        storeName: storeData.name,
        ownerName: storeData.owner_name
      },
      status: 'success'
    });

    await transaction.commit();

    return {
      card,
      store,
      managementToken
    };

  } catch (error) {
    await transaction.rollback();

    // Parse error message
    if (error.message.includes(':')) {
      const [code, message] = error.message.split(':');
      const err = new Error(message);
      err.code = code;
      throw err;
    }

    throw error;
  }
};

/**
 * Check if card can be activated
 * @param {string} publicToken
 * @returns {Object} { canActivate, reason }
 */
const checkActivationEligibility = async (publicToken) => {
  const card = await Card.findOne({
    where: { public_token: publicToken }
  });

  if (!card) {
    return { canActivate: false, reason: 'CARD_NOT_FOUND' };
  }

  if (card.activation_status === 'ACTIVE') {
    return { canActivate: false, reason: 'ALREADY_ACTIVE' };
  }

  if (card.access_status === 'DISABLED') {
    return { canActivate: false, reason: 'CARD_DISABLED' };
  }

  if (card.access_status === 'REVOKED') {
    return { canActivate: false, reason: 'CARD_REVOKED' };
  }

  return { canActivate: true, reason: null };
};

module.exports = {
  activate,
  checkActivationEligibility
};
