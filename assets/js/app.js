/**
 * SPNBDigital - Main Application
 * Entry point dan inisialisasi aplikasi
 */

const App = {
  /**
   * Inisialisasi aplikasi
   * Panggil ini di setiap halaman admin
   */
  init() {
    // Cek autentikasi
    if (!Auth.checkAuth()) {
      return;
    }

    // Inisialisasi data
    Data.init();

    // Setup event listeners global
    this.setupGlobalEvents();

    console.log('SPNBDigital App initialized');
  },

  /**
   * Inisialisasi untuk halaman publik (tidak perlu auth)
   */
  initPublic() {
    Data.init();
    console.log('SPNBDigital Public App initialized');
  },

  /**
   * Setup event listeners global
   */
  setupGlobalEvents() {
    // Escape key untuk close modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.modal-overlay.active');
        modals.forEach(modal => {
          Components.closeModal(modal.id);
        });
      }
    });

    // Responsive sidebar handling
    window.addEventListener('resize', () => {
      const sidebar = document.getElementById('sidebar');
      const overlay = document.getElementById('sidebarOverlay');
      
      if (window.innerWidth >= 1024) {
        if (sidebar) sidebar.classList.remove('open');
        if (overlay) overlay.classList.add('hidden');
      }
    });
  },

  /**
   * Render layout admin (sidebar + header + content area)
   * @param {string} activePage - ID halaman aktif
   * @param {string} title - Judul halaman
   * @param {string} subtitle - Subtitle halaman
   * @returns {object} { sidebar, header, contentId }
   */
  renderLayout(activePage, title, subtitle = '') {
    // Render sidebar
    const sidebarContainer = document.getElementById('sidebarContainer');
    if (sidebarContainer) {
      sidebarContainer.innerHTML = Components.renderSidebar(activePage);
    }

    // Render header
    const headerContainer = document.getElementById('headerContainer');
    if (headerContainer) {
      headerContainer.innerHTML = Components.renderHeader(title, subtitle);
    }

    return {
      contentId: 'mainContent'
    };
  },

  /**
   * Helper untuk membuat halaman admin dengan layout standar
   * @param {object} options - { pageId, title, subtitle, onInit }
   */
  createPage({ pageId, title, subtitle, onInit }) {
    document.addEventListener('DOMContentLoaded', () => {
      // Init app
      this.init();

      // Render layout
      this.renderLayout(pageId, title, subtitle);

      // Call page-specific init
      if (typeof onInit === 'function') {
        onInit();
      }
    });
  }
};

// Export untuk penggunaan module (opsional)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = App;
}
