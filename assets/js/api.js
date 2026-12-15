/**
 * SPNBDigital - API Client
 * Modul untuk komunikasi dengan backend API
 */

const API = {
  baseUrl: '/api',

  /**
   * Generic fetch wrapper
   */
  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    
    const defaultOptions = {
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include' // Include session cookies
    };

    const mergedOptions = {
      ...defaultOptions,
      ...options,
      headers: {
        ...defaultOptions.headers,
        ...options.headers
      }
    };

    if (mergedOptions.body && typeof mergedOptions.body === 'object') {
      mergedOptions.body = JSON.stringify(mergedOptions.body);
    }

    try {
      const response = await fetch(url, mergedOptions);
      const data = await response.json();

      if (!response.ok) {
        const error = new Error(data.message || 'Terjadi kesalahan');
        error.code = data.error;
        error.status = response.status;
        error.details = data.details;
        throw error;
      }

      return data;
    } catch (error) {
      if (error.code) throw error;
      
      // Network error
      const networkError = new Error('Tidak dapat terhubung ke server');
      networkError.code = 'NETWORK_ERROR';
      throw networkError;
    }
  },

  // GET request
  get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  },

  // POST request
  post(endpoint, body) {
    return this.request(endpoint, { method: 'POST', body });
  },

  // PUT request
  put(endpoint, body) {
    return this.request(endpoint, { method: 'PUT', body });
  },

  // DELETE request
  delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  },

  // ============================================
  // AUTH API
  // ============================================
  auth: {
    async login(username, password, authCode = '') {
      return API.post('/auth/login', { username, password, authCode });
    },

    async logout() {
      return API.post('/auth/logout');
    },

    async me() {
      return API.get('/auth/me');
    },

    async verifyCode(authCode) {
      return API.post('/auth/verify-code', { authCode });
    }
  },

  // ============================================
  // CARDS API
  // ============================================
  cards: {
    async list(params = {}) {
      const query = new URLSearchParams(params).toString();
      return API.get(`/cards${query ? '?' + query : ''}`);
    },

    async get(id) {
      return API.get(`/cards/${id}`);
    },

    async generate(quantity, notes = '') {
      return API.post('/cards/generate', { quantity, notes });
    },

    async disable(id, reason = '') {
      return API.put(`/cards/${id}/disable`, { reason });
    },

    async enable(id) {
      return API.put(`/cards/${id}/enable`);
    },

    async markAsSold(id, orderId = null) {
      return API.put(`/cards/${id}/sell`, { orderId });
    },

    getQrUrl(id, size = 256) {
      return `${API.baseUrl}/cards/${id}/qr?size=${size}`;
    }
  },

  // ============================================
  // BATCHES API
  // ============================================
  batches: {
    async list(params = {}) {
      const query = new URLSearchParams(params).toString();
      return API.get(`/batches${query ? '?' + query : ''}`);
    },

    async get(id) {
      return API.get(`/batches/${id}`);
    },

    async getCards(id, params = {}) {
      const query = new URLSearchParams(params).toString();
      return API.get(`/batches/${id}/cards${query ? '?' + query : ''}`);
    },

    getQrDownloadUrl(id, size = 256) {
      return `${API.baseUrl}/batches/${id}/qr/download?size=${size}`;
    },

    getNfcExportUrl(id) {
      return `${API.baseUrl}/batches/${id}/nfc/export`;
    }
  },

  // ============================================
  // STORES API
  // ============================================
  stores: {
    async list(params = {}) {
      const query = new URLSearchParams(params).toString();
      return API.get(`/stores${query ? '?' + query : ''}`);
    },

    async get(id) {
      return API.get(`/stores/${id}`);
    },

    async update(id, data) {
      return API.put(`/stores/${id}`, data);
    },

    async getCards(id, params = {}) {
      const query = new URLSearchParams(params).toString();
      return API.get(`/stores/${id}/cards${query ? '?' + query : ''}`);
    }
  },

  // ============================================
  // DASHBOARD API
  // ============================================
  dashboard: {
    async getStats() {
      return API.get('/dashboard/stats');
    },

    async getRecentActivity(limit = 10) {
      return API.get(`/dashboard/recent-activity?limit=${limit}`);
    },

    async getChartData(period = '7days') {
      return API.get(`/dashboard/chart-data?period=${period}`);
    }
  },

  // ============================================
  // PUBLIC API (tanpa auth)
  // ============================================
  public: {
    async getCard(token) {
      return API.get(`/public/card/${token}`);
    },

    async verifyClaimCode(token, code) {
      return API.get(`/public/verify-claim/${token}/${code}`);
    },

    async activate(data) {
      return API.post('/public/activate', data);
    }
  },

  // ============================================
  // OWNER API
  // ============================================
  owner: {
    async verify(token) {
      return API.get(`/owner/verify/${token}`);
    },

    async getStore(token) {
      return API.get(`/owner/${token}/store`);
    },

    async updateStore(token, data) {
      return API.put(`/owner/${token}/store`, data);
    },

    async getCard(token) {
      return API.get(`/owner/${token}/card`);
    }
  },

  // ============================================
  // AUDIT API
  // ============================================
  audit: {
    async list(params = {}) {
      const query = new URLSearchParams(params).toString();
      return API.get(`/audit${query ? '?' + query : ''}`);
    },

    async getEntityLogs(type, id) {
      return API.get(`/audit/entity/${type}/${id}`);
    },

    async getStats(period = '7days') {
      return API.get(`/audit/stats?period=${period}`);
    }
  },

  // ============================================
  // ORDERS API
  // ============================================
  orders: {
    async list(params = {}) {
      const query = new URLSearchParams(params).toString();
      return API.get(`/orders${query ? '?' + query : ''}`);
    },

    async get(id) {
      return API.get(`/orders/${id}`);
    },

    async create(data) {
      return API.post('/orders', data);
    },

    async update(id, data) {
      return API.put(`/orders/${id}`, data);
    },

    async updateStatus(id, status) {
      return API.put(`/orders/${id}/status`, { status });
    },

    async assignCards(id, cardIds) {
      return API.post(`/orders/${id}/cards`, { card_ids: cardIds });
    },

    async getStats() {
      return API.get('/orders/stats');
    }
  }
};

// Export untuk penggunaan global
window.API = API;
