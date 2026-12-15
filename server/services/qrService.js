/**
 * SPNBDigital - QR Service
 * Business logic untuk generate QR code
 */

const QRCode = require('qrcode');
const config = require('../config/app.config');

/**
 * Generate QR code untuk kartu
 * @param {string} publicToken - Token publik kartu
 * @param {Object} options
 * @param {number} options.size - Ukuran QR (default 256)
 * @param {string} options.format - Format output: 'png', 'svg', 'base64'
 * @returns {Buffer|string} QR code data
 */
const generateQrCode = async (publicToken, options = {}) => {
  const {
    size = config.qr.defaultSize,
    format = 'png',
    errorCorrection = config.qr.errorCorrection
  } = options;

  const url = `${config.app.publicUrl}/c/${publicToken}`;

  const qrOptions = {
    errorCorrectionLevel: errorCorrection,
    width: size,
    margin: 2,
    color: {
      dark: '#000000',
      light: '#ffffff'
    }
  };

  if (format === 'svg') {
    return QRCode.toString(url, { ...qrOptions, type: 'svg' });
  }

  if (format === 'base64') {
    return QRCode.toDataURL(url, qrOptions);
  }

  // Default: PNG buffer
  return QRCode.toBuffer(url, qrOptions);
};

/**
 * Generate batch QR codes as ZIP
 * @param {Array} cards - Array of cards with card_id and public_token
 * @param {Object} options
 * @returns {Buffer} ZIP file buffer
 */
const generateBatchQrZip = async (cards, options = {}) => {
  const { size = 256 } = options;
  
  // Dynamically require archiver (lazy load)
  let archiver;
  try {
    archiver = require('archiver');
  } catch (e) {
    // If archiver not installed, return simple error
    throw new Error('Archiver library not installed. Run: npm install archiver');
  }

  return new Promise(async (resolve, reject) => {
    const archive = archiver('zip', { zlib: { level: 9 } });
    const chunks = [];

    archive.on('data', (chunk) => chunks.push(chunk));
    archive.on('end', () => resolve(Buffer.concat(chunks)));
    archive.on('error', reject);

    // Add QR codes to archive
    for (const card of cards) {
      try {
        const qrBuffer = await generateQrCode(card.public_token, { size, format: 'png' });
        archive.append(qrBuffer, { name: `${card.card_id}.png` });
      } catch (error) {
        console.error(`Error generating QR for ${card.card_id}:`, error);
      }
    }

    archive.finalize();
  });
};

/**
 * Get QR code URL for card
 * @param {string} publicToken
 * @returns {string} Full URL
 */
const getQrUrl = (publicToken) => {
  return `${config.app.publicUrl}/c/${publicToken}`;
};

module.exports = {
  generateQrCode,
  generateBatchQrZip,
  getQrUrl
};
