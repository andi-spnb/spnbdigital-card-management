/**
 * SPNBDigital - Data Management Module
 * Mengelola data kartu, toko, dan aktivitas dengan localStorage
 */

const Data = {
  // Keys untuk localStorage
  KEYS: {
    CARDS: 'spnb_cards',
    STORES: 'spnb_stores',
    ACTIVITIES: 'spnb_activities',
    SETTINGS: 'spnb_settings'
  },

  // ============================================
  // INITIALIZATION
  // ============================================

  /**
   * Inisialisasi data dengan sample data jika kosong
   */
  init() {
    if (!localStorage.getItem(this.KEYS.CARDS)) {
      this.loadSampleData();
    }
    if (!localStorage.getItem(this.KEYS.SETTINGS)) {
      this.initSettings();
    }
  },

  /**
   * Load sample data dari file atau default
   */
  async loadSampleData() {
    try {
      const response = await fetch('../data/sample-data.json');
      const data = await response.json();
      
      localStorage.setItem(this.KEYS.CARDS, JSON.stringify(data.cards || []));
      localStorage.setItem(this.KEYS.STORES, JSON.stringify(data.stores || []));
      localStorage.setItem(this.KEYS.ACTIVITIES, JSON.stringify(data.activities || []));
    } catch (error) {
      console.log('Sample data tidak ditemukan, menggunakan data default');
      this.initDefaultData();
    }
  },

  /**
   * Inisialisasi dengan data default
   */
  initDefaultData() {
    const defaultStores = [
      { id: 'store-001', name: 'Toko Elektronik', googleReviewUrl: 'https://g.page/r/example1/review', status: 'active', cardCount: 2, createdAt: '2025-05-01T10:00:00.000Z' },
      { id: 'store-002', name: 'Apotek Sehat', googleReviewUrl: 'https://g.page/r/example2/review', status: 'active', cardCount: 1, createdAt: '2025-05-02T10:00:00.000Z' },
      { id: 'store-003', name: 'Cafe Murni', googleReviewUrl: 'https://g.page/r/example3/review', status: 'active', cardCount: 1, createdAt: '2025-05-03T10:00:00.000Z' },
      { id: 'store-004', name: 'Bengkel Motor', googleReviewUrl: 'https://g.page/r/example4/review', status: 'active', cardCount: 1, createdAt: '2025-05-04T10:00:00.000Z' },
      { id: 'store-005', name: 'Toko Buku', googleReviewUrl: 'https://g.page/r/example5/review', status: 'active', cardCount: 1, createdAt: '2025-05-05T10:00:00.000Z' }
    ];

    const defaultCards = [
      { id: 'JC-000123', token: 'a89f9h4mP', status: 'active', storeId: 'store-001', storeName: 'Toko Elektronik', googleReviewUrl: 'https://g.page/r/example1/review', createdAt: '2025-05-01T08:00:00.000Z', activatedAt: '2025-05-12T10:24:00.000Z' },
      { id: 'JC-000122', token: 'b7q2m2Kf', status: 'active', storeId: 'store-002', storeName: 'Apotek Sehat', googleReviewUrl: 'https://g.page/r/example2/review', createdAt: '2025-05-01T08:00:00.000Z', activatedAt: '2025-05-12T09:17:00.000Z' },
      { id: 'JC-000121', token: 'c9ff6e4N2', status: 'active', storeId: 'store-003', storeName: 'Cafe Murni', googleReviewUrl: 'https://g.page/r/example3/review', createdAt: '2025-05-01T08:00:00.000Z', activatedAt: '2025-05-11T16:32:00.000Z' },
      { id: 'JC-000120', token: 'd5Jk8Tq9', status: 'inactive', storeId: null, storeName: null, googleReviewUrl: null, createdAt: '2025-05-01T08:00:00.000Z', activatedAt: null },
      { id: 'JC-000119', token: 'e7X1p23L', status: 'disabled', storeId: 'store-005', storeName: 'Toko Buku', googleReviewUrl: 'https://g.page/r/example5/review', createdAt: '2025-05-01T08:00:00.000Z', activatedAt: '2025-05-10T11:08:00.000Z', disabledAt: '2025-05-11T14:20:00.000Z' }
    ];

    // Tambahkan lebih banyak kartu untuk demo pagination
    for (let i = 118; i >= 100; i--) {
      const statuses = ['active', 'active', 'active', 'inactive', 'active'];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const storeIndex = Math.floor(Math.random() * defaultStores.length);
      
      defaultCards.push({
        id: `JC-000${i}`,
        token: this.generateToken(),
        status: status,
        storeId: status === 'active' ? defaultStores[storeIndex].id : null,
        storeName: status === 'active' ? defaultStores[storeIndex].name : null,
        googleReviewUrl: status === 'active' ? defaultStores[storeIndex].googleReviewUrl : null,
        createdAt: '2025-05-01T08:00:00.000Z',
        activatedAt: status === 'active' ? '2025-05-08T10:00:00.000Z' : null
      });
    }

    const defaultActivities = [
      { id: 'act-001', type: 'card_activated', cardId: 'JC-000123', storeId: 'store-001', storeName: 'Toko Elektronik', userId: 'admin', description: 'Kartu JC-000123 diaktivasi untuk Toko Elektronik', timestamp: '2025-05-12T10:24:00.000Z' },
      { id: 'act-002', type: 'card_activated', cardId: 'JC-000122', storeId: 'store-002', storeName: 'Apotek Sehat', userId: 'admin', description: 'Kartu JC-000122 diaktivasi untuk Apotek Sehat', timestamp: '2025-05-12T09:17:00.000Z' },
      { id: 'act-003', type: 'card_activated', cardId: 'JC-000121', storeId: 'store-003', storeName: 'Cafe Murni', userId: 'admin', description: 'Kartu JC-000121 diaktivasi untuk Cafe Murni', timestamp: '2025-05-11T16:32:00.000Z' },
      { id: 'act-004', type: 'card_disabled', cardId: 'JC-000119', storeId: 'store-005', storeName: 'Toko Buku', userId: 'admin', description: 'Kartu JC-000119 dinonaktifkan', timestamp: '2025-05-11T14:20:00.000Z' },
      { id: 'act-005', type: 'store_created', storeId: 'store-005', storeName: 'Toko Buku', userId: 'admin', description: 'Toko baru ditambahkan: Toko Buku', timestamp: '2025-05-10T11:08:00.000Z' }
    ];

    localStorage.setItem(this.KEYS.CARDS, JSON.stringify(defaultCards));
    localStorage.setItem(this.KEYS.STORES, JSON.stringify(defaultStores));
    localStorage.setItem(this.KEYS.ACTIVITIES, JSON.stringify(defaultActivities));
  },

  /**
   * Inisialisasi pengaturan default
   */
  initSettings() {
    const defaultSettings = {
      redirectCountdown: 5,
      cardIdPrefix: 'JC-',
      itemsPerPage: 10,
      lastBackup: null
    };
    localStorage.setItem(this.KEYS.SETTINGS, JSON.stringify(defaultSettings));
  },

  // ============================================
  // CARDS
  // ============================================

  /**
   * Dapatkan semua kartu
   * @returns {Array}
   */
  getCards() {
    const data = localStorage.getItem(this.KEYS.CARDS);
    return data ? JSON.parse(data) : [];
  },

  /**
   * Dapatkan kartu berdasarkan ID
   * @param {string} id 
   * @returns {object|null}
   */
  getCardById(id) {
    const cards = this.getCards();
    return cards.find(card => card.id === id) || null;
  },

  /**
   * Dapatkan kartu berdasarkan token
   * @param {string} token 
   * @returns {object|null}
   */
  getCardByToken(token) {
    const cards = this.getCards();
    return cards.find(card => card.token === token) || null;
  },

  /**
   * Simpan/update kartu
   * @param {object} card 
   */
  saveCard(card) {
    const cards = this.getCards();
    const index = cards.findIndex(c => c.id === card.id);
    
    card.updatedAt = new Date().toISOString();
    
    if (index >= 0) {
      cards[index] = { ...cards[index], ...card };
    } else {
      card.createdAt = new Date().toISOString();
      cards.unshift(card);
    }
    
    localStorage.setItem(this.KEYS.CARDS, JSON.stringify(cards));
    return card;
  },

  /**
   * Aktivasi kartu
   * @param {string} cardId 
   * @param {string} storeId 
   * @param {string} storeName 
   * @param {string} googleReviewUrl 
   */
  activateCard(cardId, storeId, storeName, googleReviewUrl) {
    const card = this.getCardById(cardId);
    if (!card) return null;

    card.status = 'active';
    card.storeId = storeId;
    card.storeName = storeName;
    card.googleReviewUrl = googleReviewUrl;
    card.activatedAt = new Date().toISOString();

    this.saveCard(card);

    // Update jumlah kartu di toko
    this.updateStoreCardCount(storeId);

    // Log aktivitas
    this.logActivity({
      type: 'card_activated',
      cardId: cardId,
      storeId: storeId,
      storeName: storeName,
      description: `Kartu ${cardId} diaktivasi untuk ${storeName}`
    });

    return card;
  },

  /**
   * Nonaktifkan kartu
   * @param {string} cardId 
   */
  disableCard(cardId) {
    const card = this.getCardById(cardId);
    if (!card) return null;

    const oldStoreId = card.storeId;
    
    card.status = 'disabled';
    card.disabledAt = new Date().toISOString();

    this.saveCard(card);

    // Update jumlah kartu di toko lama
    if (oldStoreId) {
      this.updateStoreCardCount(oldStoreId);
    }

    // Log aktivitas
    this.logActivity({
      type: 'card_disabled',
      cardId: cardId,
      storeId: card.storeId,
      storeName: card.storeName,
      description: `Kartu ${cardId} dinonaktifkan`
    });

    return card;
  },

  /**
   * Dapatkan statistik kartu
   * @returns {object}
   */
  getCardStats() {
    const cards = this.getCards();
    return {
      total: cards.length,
      active: cards.filter(c => c.status === 'active').length,
      inactive: cards.filter(c => c.status === 'inactive').length,
      disabled: cards.filter(c => c.status === 'disabled').length
    };
  },

  /**
   * Filter kartu
   * @param {object} filters - { status, search, storeId }
   * @returns {Array}
   */
  filterCards(filters = {}) {
    let cards = this.getCards();

    if (filters.status && filters.status !== 'all') {
      cards = cards.filter(c => c.status === filters.status);
    }

    if (filters.search) {
      const search = filters.search.toLowerCase();
      cards = cards.filter(c => 
        c.id.toLowerCase().includes(search) ||
        (c.storeName && c.storeName.toLowerCase().includes(search)) ||
        (c.token && c.token.toLowerCase().includes(search))
      );
    }

    if (filters.storeId) {
      cards = cards.filter(c => c.storeId === filters.storeId);
    }

    return cards;
  },

  // ============================================
  // STORES
  // ============================================

  /**
   * Dapatkan semua toko
   * @returns {Array}
   */
  getStores() {
    const data = localStorage.getItem(this.KEYS.STORES);
    return data ? JSON.parse(data) : [];
  },

  /**
   * Dapatkan toko berdasarkan ID
   * @param {string} id 
   * @returns {object|null}
   */
  getStoreById(id) {
    const stores = this.getStores();
    return stores.find(store => store.id === id) || null;
  },

  /**
   * Simpan/update toko
   * @param {object} store 
   */
  saveStore(store) {
    const stores = this.getStores();
    const index = stores.findIndex(s => s.id === store.id);
    
    store.updatedAt = new Date().toISOString();
    
    if (index >= 0) {
      stores[index] = { ...stores[index], ...store };
      
      this.logActivity({
        type: 'store_updated',
        storeId: store.id,
        storeName: store.name,
        description: `Toko ${store.name} diperbarui`
      });
    } else {
      store.id = store.id || this.generateId('store');
      store.createdAt = new Date().toISOString();
      store.cardCount = 0;
      store.status = 'active';
      stores.unshift(store);
      
      this.logActivity({
        type: 'store_created',
        storeId: store.id,
        storeName: store.name,
        description: `Toko baru ditambahkan: ${store.name}`
      });
    }
    
    localStorage.setItem(this.KEYS.STORES, JSON.stringify(stores));
    return store;
  },

  /**
   * Hapus toko
   * @param {string} id 
   */
  deleteStore(id) {
    const stores = this.getStores();
    const store = stores.find(s => s.id === id);
    
    if (store) {
      const filtered = stores.filter(s => s.id !== id);
      localStorage.setItem(this.KEYS.STORES, JSON.stringify(filtered));
      
      this.logActivity({
        type: 'store_deleted',
        storeId: id,
        storeName: store.name,
        description: `Toko ${store.name} dihapus`
      });
    }
  },

  /**
   * Update jumlah kartu di toko
   * @param {string} storeId 
   */
  updateStoreCardCount(storeId) {
    const store = this.getStoreById(storeId);
    if (!store) return;

    const cards = this.getCards();
    store.cardCount = cards.filter(c => c.storeId === storeId && c.status === 'active').length;
    this.saveStore(store);
  },

  // ============================================
  // ACTIVITIES
  // ============================================

  /**
   * Dapatkan semua aktivitas
   * @returns {Array}
   */
  getActivities() {
    const data = localStorage.getItem(this.KEYS.ACTIVITIES);
    return data ? JSON.parse(data) : [];
  },

  /**
   * Log aktivitas baru
   * @param {object} activity 
   */
  logActivity(activity) {
    const activities = this.getActivities();
    
    const newActivity = {
      id: this.generateId('act'),
      ...activity,
      userId: activity.userId || (typeof Auth !== 'undefined' && Auth.getCurrentUser() ? Auth.getCurrentUser().username : 'system'),
      timestamp: new Date().toISOString()
    };
    
    activities.unshift(newActivity);
    
    // Simpan maksimal 500 aktivitas terakhir
    const trimmed = activities.slice(0, 500);
    localStorage.setItem(this.KEYS.ACTIVITIES, JSON.stringify(trimmed));
    
    return newActivity;
  },

  /**
   * Filter aktivitas
   * @param {object} filters - { type, dateFrom, dateTo }
   * @returns {Array}
   */
  filterActivities(filters = {}) {
    let activities = this.getActivities();

    if (filters.type && filters.type !== 'all') {
      activities = activities.filter(a => a.type === filters.type);
    }

    if (filters.dateFrom) {
      const from = new Date(filters.dateFrom);
      activities = activities.filter(a => new Date(a.timestamp) >= from);
    }

    if (filters.dateTo) {
      const to = new Date(filters.dateTo);
      to.setHours(23, 59, 59, 999);
      activities = activities.filter(a => new Date(a.timestamp) <= to);
    }

    return activities;
  },

  /**
   * Dapatkan aktivitas terbaru
   * @param {number} limit 
   * @returns {Array}
   */
  getRecentActivities(limit = 5) {
    const activities = this.getActivities();
    return activities.slice(0, limit);
  },

  // ============================================
  // SETTINGS
  // ============================================

  /**
   * Dapatkan pengaturan
   * @returns {object}
   */
  getSettings() {
    const data = localStorage.getItem(this.KEYS.SETTINGS);
    return data ? JSON.parse(data) : {};
  },

  /**
   * Simpan pengaturan
   * @param {object} settings 
   */
  saveSettings(settings) {
    const current = this.getSettings();
    const updated = { ...current, ...settings };
    localStorage.setItem(this.KEYS.SETTINGS, JSON.stringify(updated));
    return updated;
  },

  // ============================================
  // UTILITIES
  // ============================================

  /**
   * Generate ID unik
   * @param {string} prefix 
   * @returns {string}
   */
  generateId(prefix = 'id') {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).substr(2, 9)}`;
  },

  /**
   * Generate token unik untuk kartu
   * @returns {string}
   */
  generateToken() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let token = '';
    for (let i = 0; i < 9; i++) {
      token += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return token;
  },

  /**
   * Generate ID kartu baru
   * @returns {string}
   */
  generateCardId() {
    const settings = this.getSettings();
    const prefix = settings.cardIdPrefix || 'JC-';
    const cards = this.getCards();
    
    // Cari nomor tertinggi
    let maxNum = 0;
    cards.forEach(card => {
      const match = card.id.match(/(\d+)$/);
      if (match) {
        const num = parseInt(match[1]);
        if (num > maxNum) maxNum = num;
      }
    });
    
    const newNum = (maxNum + 1).toString().padStart(6, '0');
    return `${prefix}${newNum}`;
  },

  /**
   * Reset semua data (untuk testing)
   */
  resetAllData() {
    localStorage.removeItem(this.KEYS.CARDS);
    localStorage.removeItem(this.KEYS.STORES);
    localStorage.removeItem(this.KEYS.ACTIVITIES);
    localStorage.removeItem(this.KEYS.SETTINGS);
    this.init();
  }
};

// Auto-init saat script dimuat
if (typeof window !== 'undefined') {
  Data.init();
}

// Export untuk penggunaan module (opsional)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Data;
}
