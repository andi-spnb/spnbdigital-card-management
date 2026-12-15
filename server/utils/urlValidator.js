/**
 * SPNBDigital - URL Validator Utility
 * Validasi URL Google Review
 */

const config = require('../config/app.config');

/**
 * Validate Google Review URL
 * @param {string} url
 * @returns {Object} { valid: boolean, message?: string }
 */
const validate = (url) => {
  if (!url) {
    return { valid: false, message: 'URL tidak boleh kosong' };
  }

  // Basic URL format validation
  let parsedUrl;
  try {
    parsedUrl = new URL(url);
  } catch (e) {
    return { valid: false, message: 'Format URL tidak valid' };
  }

  // Must be HTTPS
  if (parsedUrl.protocol !== 'https:') {
    return { valid: false, message: 'URL harus menggunakan HTTPS' };
  }

  // Check allowed domains
  const hostname = parsedUrl.hostname.toLowerCase();
  const allowedDomains = config.google.allowedDomains;

  const isAllowedDomain = allowedDomains.some(domain => {
    // Exact match or subdomain match
    return hostname === domain || hostname.endsWith('.' + domain);
  });

  if (!isAllowedDomain) {
    return { 
      valid: false, 
      message: `URL harus dari domain Google yang valid (${allowedDomains.join(', ')})` 
    };
  }

  // Additional checks for specific Google URLs
  if (hostname.includes('google.com') || hostname.includes('google.co.id')) {
    // Check if it looks like a Maps/Review URL
    const path = parsedUrl.pathname + parsedUrl.search;
    
    // Valid patterns:
    // - /maps/place/...
    // - /maps?...
    // - /search?...
    // - /url?...
    const validPatterns = [
      /^\/maps/,
      /^\/search/,
      /^\/url/,
      /^\/local\/place/
    ];

    const hasValidPattern = validPatterns.some(pattern => pattern.test(parsedUrl.pathname));
    
    // If it's a google.com URL but doesn't match patterns, still allow
    // because Google has many valid URL formats
  }

  // Check g.page or goo.gl short URLs
  if (hostname === 'g.page' || hostname === 'goo.gl') {
    // These are short URLs, should have a path
    if (!parsedUrl.pathname || parsedUrl.pathname === '/') {
      return { valid: false, message: 'URL shortlink tidak valid' };
    }
  }

  // Check maps.app.goo.gl
  if (hostname === 'maps.app.goo.gl') {
    if (!parsedUrl.pathname || parsedUrl.pathname === '/') {
      return { valid: false, message: 'URL Maps shortlink tidak valid' };
    }
  }

  return { valid: true };
};

/**
 * Extract place info from Google URL (if possible)
 * @param {string} url
 * @returns {Object|null}
 */
const extractPlaceInfo = (url) => {
  try {
    const parsedUrl = new URL(url);
    
    // Try to extract place name from URL path
    const pathMatch = parsedUrl.pathname.match(/\/maps\/place\/([^\/]+)/);
    if (pathMatch) {
      const placeName = decodeURIComponent(pathMatch[1].replace(/\+/g, ' '));
      return { placeName };
    }

    return null;
  } catch (e) {
    return null;
  }
};

/**
 * Normalize Google Review URL
 * @param {string} url
 * @returns {string}
 */
const normalize = (url) => {
  try {
    const parsedUrl = new URL(url);
    // Remove tracking parameters but keep essential ones
    const cleanParams = new URLSearchParams();
    
    // Keep only essential parameters
    const keepParams = ['q', 'query', 'place_id', 'cid'];
    for (const param of keepParams) {
      if (parsedUrl.searchParams.has(param)) {
        cleanParams.set(param, parsedUrl.searchParams.get(param));
      }
    }

    // Rebuild URL
    let normalizedUrl = `${parsedUrl.protocol}//${parsedUrl.host}${parsedUrl.pathname}`;
    if (cleanParams.toString()) {
      normalizedUrl += '?' + cleanParams.toString();
    }

    return normalizedUrl;
  } catch (e) {
    return url;
  }
};

/**
 * Check if URL is a Google Review URL
 * @param {string} url
 * @returns {boolean}
 */
const isGoogleReviewUrl = (url) => {
  const result = validate(url);
  return result.valid;
};

module.exports = {
  validate,
  extractPlaceInfo,
  normalize,
  isGoogleReviewUrl
};
