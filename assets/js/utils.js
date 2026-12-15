/**
 * SPNBDigital - Utility Functions
 * Fungsi-fungsi utilitas umum
 */

const Utils = {
  /**
   * Format tanggal ke format Indonesia
   * @param {string|Date} date 
   * @param {boolean} includeTime 
   * @returns {string}
   */
  formatDate(date, includeTime = false) {
    if (!date) return '-';
    
    const d = new Date(date);
    const options = {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    };
    
    if (includeTime) {
      options.hour = '2-digit';
      options.minute = '2-digit';
    }
    
    return d.toLocaleDateString('id-ID', options);
  },

  /**
   * Format tanggal ke format singkat
   * @param {string|Date} date 
   * @returns {string}
   */
  formatDateShort(date) {
    if (!date) return '-';
    
    const d = new Date(date);
    return d.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  },

  /**
   * Format tanggal dan waktu
   * @param {string|Date} date 
   * @returns {string}
   */
  formatDateTime(date) {
    if (!date) return '-';
    
    const d = new Date(date);
    return d.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  },

  /**
   * Format waktu relatif (e.g., "2 jam yang lalu")
   * @param {string|Date} date 
   * @returns {string}
   */
  formatRelativeTime(date) {
    if (!date) return '-';
    
    const d = new Date(date);
    const now = new Date();
    const diffMs = now - d;
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);
    
    if (diffSec < 60) return 'Baru saja';
    if (diffMin < 60) return `${diffMin} menit yang lalu`;
    if (diffHour < 24) return `${diffHour} jam yang lalu`;
    if (diffDay < 7) return `${diffDay} hari yang lalu`;
    
    return this.formatDateShort(date);
  },

  /**
   * Validasi URL
   * @param {string} url 
   * @returns {boolean}
   */
  isValidUrl(url) {
    if (!url) return false;
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Validasi URL Google Review
   * @param {string} url 
   * @returns {boolean}
   */
  isValidGoogleReviewUrl(url) {
    if (!this.isValidUrl(url)) return false;
    
    const validPatterns = [
      /^https?:\/\/(www\.)?google\.com\/maps/,
      /^https?:\/\/g\.page\//,
      /^https?:\/\/maps\.google\.com/,
      /^https?:\/\/(www\.)?google\.com\/local\/place/,
      /^https?:\/\/(www\.)?google\.[a-z]+\/maps/
    ];
    
    return validPatterns.some(pattern => pattern.test(url));
  },

  /**
   * Sanitasi input untuk mencegah XSS
   * @param {string} str 
   * @returns {string}
   */
  sanitizeInput(str) {
    if (!str) return '';
    
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  },

  /**
   * Escape HTML entities
   * @param {string} str 
   * @returns {string}
   */
  escapeHtml(str) {
    if (!str) return '';
    
    const htmlEntities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    };
    
    return str.replace(/[&<>"']/g, char => htmlEntities[char]);
  },

  /**
   * Truncate text dengan ellipsis
   * @param {string} str 
   * @param {number} maxLength 
   * @returns {string}
   */
  truncate(str, maxLength = 50) {
    if (!str || str.length <= maxLength) return str;
    return str.substring(0, maxLength - 3) + '...';
  },

  /**
   * Debounce function
   * @param {Function} func 
   * @param {number} wait 
   * @returns {Function}
   */
  debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  /**
   * Copy text ke clipboard
   * @param {string} text 
   * @returns {Promise<boolean>}
   */
  async copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback untuk browser lama
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const result = document.execCommand('copy');
      document.body.removeChild(textarea);
      return result;
    }
  },

  /**
   * Format angka dengan pemisah ribuan
   * @param {number} num 
   * @returns {string}
   */
  formatNumber(num) {
    if (num === null || num === undefined) return '0';
    return num.toLocaleString('id-ID');
  },

  /**
   * Format persentase
   * @param {number} value 
   * @param {number} total 
   * @param {number} decimals 
   * @returns {string}
   */
  formatPercentage(value, total, decimals = 0) {
    if (!total || total === 0) return '0%';
    const percentage = (value / total) * 100;
    return percentage.toFixed(decimals) + '%';
  },

  /**
   * Get query parameter dari URL
   * @param {string} name 
   * @returns {string|null}
   */
  getQueryParam(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
  },

  /**
   * Set query parameter di URL
   * @param {string} name 
   * @param {string} value 
   */
  setQueryParam(name, value) {
    const url = new URL(window.location);
    if (value) {
      url.searchParams.set(name, value);
    } else {
      url.searchParams.delete(name);
    }
    window.history.replaceState({}, '', url);
  },

  /**
   * Download file
   * @param {string} content 
   * @param {string} filename 
   * @param {string} mimeType 
   */
  downloadFile(content, filename, mimeType = 'text/plain') {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  },

  /**
   * Parse CSV string ke array of objects
   * @param {string} csv 
   * @returns {Array}
   */
  parseCSV(csv) {
    const lines = csv.trim().split('\n');
    if (lines.length < 2) return [];
    
    const headers = lines[0].split(',').map(h => h.trim());
    const data = [];
    
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim());
      const obj = {};
      headers.forEach((header, index) => {
        obj[header] = values[index] || '';
      });
      data.push(obj);
    }
    
    return data;
  },

  /**
   * Convert array of objects ke CSV string
   * @param {Array} data 
   * @param {Array} headers 
   * @returns {string}
   */
  toCSV(data, headers) {
    if (!data || data.length === 0) return '';
    
    const keys = headers || Object.keys(data[0]);
    const csvHeaders = keys.join(',');
    
    const csvRows = data.map(obj => {
      return keys.map(key => {
        let value = obj[key] || '';
        // Escape quotes dan wrap dalam quotes jika mengandung koma
        if (value.toString().includes(',') || value.toString().includes('"')) {
          value = '"' + value.toString().replace(/"/g, '""') + '"';
        }
        return value;
      }).join(',');
    });
    
    return csvHeaders + '\n' + csvRows.join('\n');
  },

  /**
   * Generate warna random untuk chart
   * @param {number} count 
   * @returns {Array}
   */
  generateColors(count) {
    const colors = [
      '#0878F9', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
      '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1'
    ];
    
    const result = [];
    for (let i = 0; i < count; i++) {
      result.push(colors[i % colors.length]);
    }
    return result;
  },

  /**
   * Sleep/delay function
   * @param {number} ms 
   * @returns {Promise}
   */
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  },

  /**
   * Check apakah device adalah mobile
   * @returns {boolean}
   */
  isMobile() {
    return window.innerWidth < 768;
  },

  /**
   * Check apakah device adalah tablet
   * @returns {boolean}
   */
  isTablet() {
    return window.innerWidth >= 768 && window.innerWidth < 1024;
  },

  /**
   * Check apakah device adalah desktop
   * @returns {boolean}
   */
  isDesktop() {
    return window.innerWidth >= 1024;
  }
};

// Export untuk penggunaan module (opsional)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Utils;
}
