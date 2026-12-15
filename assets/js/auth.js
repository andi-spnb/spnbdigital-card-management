/**
 * SPNBDigital - Authentication Module
 * Mengelola autentikasi pengguna dengan session backend
 */

const Auth = {
  // Cache user data
  _currentUser: null,

  /**
   * Login pengguna via API
   * @param {string} username 
   * @param {string} password 
   * @param {string} authCode - Kode otorisasi admin
   * @returns {Promise<object>} { success: boolean, message: string, user?: object }
   */
  async login(username, password, authCode = '') {
    // Validasi input
    if (!username || !password) {
      return { success: false, message: 'Username dan password harus diisi' };
    }

    try {
      const response = await API.auth.login(username, password, authCode);
      
      if (response.success) {
        this._currentUser = response.data.user;
        return { 
          success: true, 
          message: 'Login berhasil',
          user: response.data.user
        };
      }

      return { success: false, message: response.message || 'Login gagal' };
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        message: error.message || 'Terjadi kesalahan saat login',
        code: error.code
      };
    }
  },

  /**
   * Logout pengguna
   */
  async logout() {
    try {
      await API.auth.logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
    
    this._currentUser = null;
    
    // Redirect ke halaman login
    window.location.href = '/app/login.html';
  },

  /**
   * Cek apakah pengguna sudah login
   * @returns {Promise<boolean>}
   */
  async isLoggedIn() {
    try {
      const response = await API.auth.me();
      if (response.success && response.data.user) {
        this._currentUser = response.data.user;
        return true;
      }
      return false;
    } catch (error) {
      return false;
    }
  },

  /**
   * Dapatkan data pengguna saat ini
   * @returns {Promise<object|null>}
   */
  async getCurrentUser() {
    if (this._currentUser) {
      return this._currentUser;
    }

    try {
      const response = await API.auth.me();
      if (response.success && response.data.user) {
        this._currentUser = response.data.user;
        return this._currentUser;
      }
      return null;
    } catch (error) {
      return null;
    }
  },

  /**
   * Cek autentikasi dan redirect jika belum login
   * Panggil fungsi ini di setiap halaman yang membutuhkan autentikasi
   * @returns {Promise<boolean>}
   */
  async checkAuth() {
    const loggedIn = await this.isLoggedIn();
    if (!loggedIn) {
      window.location.href = '/app/login.html';
      return false;
    }
    return true;
  },

  /**
   * Redirect ke dashboard jika sudah login
   * Panggil fungsi ini di halaman login
   * @returns {Promise<boolean>}
   */
  async redirectIfLoggedIn() {
    const loggedIn = await this.isLoggedIn();
    if (loggedIn) {
      window.location.href = '/app/dashboard.html';
      return true;
    }
    return false;
  },

  /**
   * Get cached user (synchronous, may be null if not yet fetched)
   * @returns {object|null}
   */
  getCachedUser() {
    return this._currentUser;
  }
};

// Export untuk penggunaan global
window.Auth = Auth;
