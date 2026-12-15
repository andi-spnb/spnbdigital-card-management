/**
 * SPNBDigital - UI Components
 * Komponen UI yang dapat digunakan kembali
 */

const Components = {
  
  // ============================================
  // ICONS (SVG)
  // ============================================
  
  icons: {
    logo: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10"></circle>
      <path d="M12 2a7 7 0 1 0 7 7"></path>
      <path d="M12 6a3 3 0 1 0 3 3"></path>
    </svg>`,
    
    dashboard: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <rect height="7" width="7" x="3" y="3"></rect>
      <rect height="7" width="7" x="14" y="3"></rect>
      <rect height="7" width="7" x="14" y="14"></rect>
      <rect height="7" width="7" x="3" y="14"></rect>
    </svg>`,
    
    card: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <rect height="14" rx="2" width="20" x="2" y="5"></rect>
      <line x1="2" x2="22" y1="10" y2="10"></line>
    </svg>`,
    
    store: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
      <polyline points="9 22 9 12 15 12 15 22"></polyline>
    </svg>`,
    
    link: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
    </svg>`,
    
    clock: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>`,
    
    qrcode: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <rect height="6" width="6" x="3" y="3"></rect>
      <rect height="6" width="6" x="15" y="3"></rect>
      <rect height="6" width="6" x="3" y="15"></rect>
      <rect height="3" width="3" x="15" y="15"></rect>
      <rect height="3" width="3" x="18" y="18"></rect>
      <rect height="3" width="3" x="15" y="18"></rect>
      <rect height="3" width="3" x="18" y="15"></rect>
    </svg>`,
    
    settings: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="3"></circle>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    </svg>`,
    
    logout: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
      <polyline points="16 17 21 12 16 7"></polyline>
      <line x1="21" x2="9" y1="12" y2="12"></line>
    </svg>`,
    
    menu: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round" stroke-linejoin="round"></path>
    </svg>`,
    
    bell: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
    </svg>`,
    
    search: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" x2="16.65" y1="21" y2="16.65"></line>
    </svg>`,
    
    plus: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <line x1="12" x2="12" y1="5" y2="19"></line>
      <line x1="5" x2="19" y1="12" y2="12"></line>
    </svg>`,
    
    edit: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
    </svg>`,
    
    trash: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </svg>`,
    
    eye: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>`,
    
    eyeOff: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
      <line x1="1" x2="23" y1="1" y2="23"></line>
    </svg>`,
    
    x: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <line x1="18" x2="6" y1="6" y2="18"></line>
      <line x1="6" x2="18" y1="6" y2="18"></line>
    </svg>`,
    
    check: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>`,
    
    chevronDown: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>`,
    
    chevronLeft: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <polyline points="15 18 9 12 15 6"></polyline>
    </svg>`,
    
    chevronRight: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>`,
    
    user: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>`,
    
    lock: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <rect height="11" rx="2" width="18" x="3" y="11"></rect>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>`,
    
    externalLink: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
      <polyline points="15 3 21 3 21 9"></polyline>
      <line x1="10" x2="21" y1="14" y2="3"></line>
    </svg>`,
    
    download: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
      <polyline points="7 10 12 15 17 10"></polyline>
      <line x1="12" x2="12" y1="15" y2="3"></line>
    </svg>`,
    
    filter: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
    </svg>`,
    
    calendar: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <rect height="18" rx="2" width="18" x="3" y="4"></rect>
      <line x1="16" x2="16" y1="2" y2="6"></line>
      <line x1="8" x2="8" y1="2" y2="6"></line>
      <line x1="3" x2="21" y1="10" y2="10"></line>
    </svg>`,
    
    clipboard: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
    </svg>`,
    
    folder: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
    </svg>`,
    
    refresh: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <polyline points="23 4 23 10 17 10"></polyline>
      <polyline points="1 20 1 14 7 14"></polyline>
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
    </svg>`,
    
    copy: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <rect height="13" rx="2" width="13" x="9" y="9"></rect>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>`,
    
    star: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>`,
    
    starFilled: `<svg class="w-full h-full" fill="currentColor" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>`,
    
    share: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <circle cx="18" cy="5" r="3"></circle>
      <circle cx="6" cy="12" r="3"></circle>
      <circle cx="18" cy="19" r="3"></circle>
      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49"></line>
      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49"></line>
    </svg>`,
    
    print: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <polyline points="6 9 6 2 18 2 18 9"></polyline>
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
      <rect height="8" width="12" x="6" y="14"></rect>
    </svg>`,
    
    image: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <rect height="18" rx="2" width="18" x="3" y="3"></rect>
      <circle cx="8.5" cy="8.5" r="1.5"></circle>
      <polyline points="21 15 16 10 5 21"></polyline>
    </svg>`,
    
    mapPin: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3"></circle>
    </svg>`,
    
    phone: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
    </svg>`,
    
    mail: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
      <polyline points="22,6 12,13 2,6"></polyline>
    </svg>`,
    
    info: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" x2="12" y1="16" y2="12"></line>
      <line x1="12" x2="12.01" y1="8" y2="8"></line>
    </svg>`,
    
    alertCircle: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" x2="12" y1="8" y2="12"></line>
      <line x1="12" x2="12.01" y1="16" y2="16"></line>
    </svg>`,
    
    checkCircle: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>`,
    
    xCircle: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="15" x2="9" y1="9" y2="15"></line>
      <line x1="9" x2="15" y1="9" y2="15"></line>
    </svg>`,
    
    arrowUp: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <line x1="12" x2="12" y1="19" y2="5"></line>
      <polyline points="5 12 12 5 19 12"></polyline>
    </svg>`,
    
    arrowDown: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <line x1="12" x2="12" y1="5" y2="19"></line>
      <polyline points="19 12 12 19 5 12"></polyline>
    </svg>`,
    
    package: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <line x1="16.5" x2="7.5" y1="9.4" y2="4.21"></line>
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
      <line x1="12" x2="12" y1="22.08" y2="12"></line>
    </svg>`,
    
    truck: `<svg class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <rect height="10" width="16" x="1" y="3"></rect>
      <polyline points="16 8 20 8 23 11 23 16 16 16 16 8"></polyline>
      <circle cx="5.5" cy="18.5" r="2.5"></circle>
      <circle cx="18.5" cy="18.5" r="2.5"></circle>
    </svg>`
  },

  // ============================================
  // SIDEBAR
  // ============================================
  
  /**
   * Render sidebar navigation (Desktop) + Bottom Navigation (Mobile)
   * @param {string} activePage - Halaman aktif saat ini
   * @returns {string} HTML string
   */
  renderSidebar(activePage = 'dashboard') {
    // Menu utama - urutan mengikuti Android bottom nav
    const menuItems = [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', href: '/app/dashboard.html' },
      { id: 'kartu', label: 'Kartu', icon: 'card', href: '/app/kartu.html' },
      { id: 'pesanan', label: 'Pesanan', icon: 'clipboard', href: '/app/pesanan.html' },
      { id: 'toko', label: 'Toko', icon: 'store', href: '/app/toko.html' },
      { id: 'batch', label: 'Batch', icon: 'package', href: '/app/batch.html' },
      { id: 'riwayat', label: 'Riwayat', icon: 'clock', href: '/app/riwayat.html' },
      { id: 'pengaturan', label: 'Pengaturan', icon: 'settings', href: '/app/pengaturan.html' }
    ];

    // Desktop sidebar menu
    const menuHtml = menuItems.map(item => `
      <a href="${item.href}" 
         class="nav-item ${activePage === item.id ? 'active' : ''}"
         data-page="${item.id}">
        <span class="w-5 h-5">${this.icons[item.icon]}</span>
        <span class="nav-label">${item.label}</span>
      </a>
    `).join('');

    // Bottom nav items (mobile) - 5 items max
    const bottomNavItems = [
      { id: 'dashboard', label: 'Home', icon: 'dashboard', href: '/app/dashboard.html' },
      { id: 'kartu', label: 'Kartu', icon: 'card', href: '/app/kartu.html' },
      { id: 'pesanan', label: 'Pesanan', icon: 'clipboard', href: '/app/pesanan.html' },
      { id: 'toko', label: 'Toko', icon: 'store', href: '/app/toko.html' },
      { id: 'more', label: 'Lainnya', icon: 'menu', href: '#' }
    ];

    // More menu items - sisanya yang tidak ada di bottom nav
    const moreMenuItems = [
      { id: 'batch', label: 'Batch Produksi', icon: 'package', href: '/app/batch.html' },
      { id: 'riwayat', label: 'Riwayat', icon: 'clock', href: '/app/riwayat.html' },
      { id: 'pengaturan', label: 'Pengaturan', icon: 'settings', href: '/app/pengaturan.html' }
    ];

    const isMoreActive = ['batch', 'riwayat', 'pengaturan'].includes(activePage);

    const bottomNavHtml = bottomNavItems.map(item => {
      const isActive = item.id === 'more' ? isMoreActive : activePage === item.id;
      const onclick = item.id === 'more' ? 'onclick="Components.toggleMoreMenu(event)"' : '';
      return `
        <a href="${item.href}" 
           class="bottom-nav-item ${isActive ? 'active' : ''}"
           data-page="${item.id}"
           ${onclick}>
          ${this.icons[item.icon]}
          <span>${item.label}</span>
        </a>
      `;
    }).join('');

    const moreMenuHtml = moreMenuItems.map(item => `
      <a href="${item.href}" class="more-menu-item ${activePage === item.id ? 'bg-blue-50 text-blue-600' : ''}">
        ${this.icons[item.icon]}
        <span>${item.label}</span>
      </a>
    `).join('');

    return `
      <!-- Desktop Sidebar -->
      <aside class="sidebar" id="sidebar">
        <!-- Logo -->
        <div class="p-5 border-b border-white/10">
          <a href="/app/dashboard.html" class="flex items-center space-x-3">
            <img src="/assets/images/logo.png" alt="SPNBDigital" class="w-9 h-9 object-contain">
            <div class="nav-label">
              <span class="text-lg font-extrabold tracking-tight text-white">SPNBDigital</span>
              <span class="block text-[10px] text-blue-300 font-medium -mt-0.5">Review Management</span>
            </div>
          </a>
        </div>
        
        <!-- Navigation -->
        <nav class="flex-1 p-4 space-y-1 overflow-y-auto">
          <div class="text-[10px] uppercase tracking-wider text-slate-500 font-semibold px-3 mb-2">Menu Utama</div>
          ${menuHtml}
        </nav>
        
        <!-- User & Logout -->
        <div class="p-4 border-t border-white/10">
          <div class="flex items-center space-x-3 px-3 py-2 mb-2">
            <div class="w-9 h-9 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 text-white font-bold text-sm flex items-center justify-center">
              ${typeof Auth !== 'undefined' && Auth.getCurrentUser() ? Auth.getCurrentUser().name?.charAt(0).toUpperCase() || 'A' : 'A'}
            </div>
            <div class="nav-label flex-1 min-w-0">
              <div class="text-sm font-semibold text-white truncate">${typeof Auth !== 'undefined' && Auth.getCurrentUser() ? Auth.getCurrentUser().name || 'Admin' : 'Admin'}</div>
              <div class="text-[11px] text-slate-400">Administrator</div>
            </div>
          </div>
          <button onclick="Auth.logout()" class="nav-item w-full text-left hover:bg-red-500/20 hover:text-red-400 group">
            <span class="w-5 h-5 group-hover:text-red-400">${this.icons.logout}</span>
            <span class="nav-label">Keluar</span>
          </button>
        </div>
      </aside>
      
      <!-- Mobile Bottom Navigation -->
      <nav class="bottom-nav" id="bottomNav">
        <div class="bottom-nav-items">
          ${bottomNavHtml}
        </div>
      </nav>
      
      <!-- More Menu Overlay (Mobile) -->
      <div class="more-menu-overlay" id="moreMenuOverlay" onclick="Components.toggleMoreMenu(event)">
        <div class="more-menu" onclick="event.stopPropagation()">
          <div class="more-menu-handle"></div>
          <div class="space-y-1">
            ${moreMenuHtml}
          </div>
          <div class="mt-4 pt-4 border-t border-slate-100">
            <button onclick="Auth.logout()" class="more-menu-item w-full text-left text-red-600">
              ${this.icons.logout}
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </div>
    `;
  },
  
  /**
   * Toggle more menu (mobile)
   */
  toggleMoreMenu(event) {
    if (event) event.preventDefault();
    const overlay = document.getElementById('moreMenuOverlay');
    if (overlay) {
      overlay.classList.toggle('active');
      document.body.style.overflow = overlay.classList.contains('active') ? 'hidden' : '';
    }
  },

  /**
   * Toggle sidebar untuk mobile
   */
  toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    sidebar.classList.toggle('open');
    overlay.classList.toggle('hidden');
  },

  // ============================================
  // HEADER
  // ============================================
  
  /**
   * Render header dengan user info
   * @param {string} title - Judul halaman
   * @param {string} subtitle - Subtitle (opsional)
   * @returns {string} HTML string
   */
  renderHeader(title, subtitle = '') {
    const user = typeof Auth !== 'undefined' ? Auth.getCurrentUser() : { name: 'Admin', username: 'admin' };
    
    return `
      <header class="bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 py-3 sticky top-0 z-30">
        <div class="flex items-center justify-between">
          <!-- Left: Logo (mobile) + Title -->
          <div class="flex items-center space-x-3 min-w-0 flex-1">
            <!-- Mobile Logo -->
            <a href="/app/dashboard.html" class="lg:hidden flex-shrink-0">
              <img src="/assets/images/logo.png" alt="SPNBDigital" class="w-8 h-8 object-contain">
            </a>
            
            <div class="min-w-0">
              <h1 class="text-base sm:text-lg font-bold text-slate-900 truncate">${title}</h1>
              ${subtitle ? `<p class="text-[11px] sm:text-xs text-slate-500 truncate">${subtitle}</p>` : ''}
            </div>
          </div>
          
          <!-- Right: Actions -->
          <div class="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
            <!-- Search (desktop only) -->
            <div class="hidden lg:flex items-center">
              <div class="relative">
                <input type="text" placeholder="Cari..." class="w-44 pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50/80 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition placeholder-slate-400">
                <svg class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" x2="16.65" y1="21" y2="16.65"></line>
                </svg>
              </div>
            </div>
            
            <!-- Notifications -->
            <button class="relative p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
              </svg>
              <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <!-- User (desktop only) -->
            <div class="hidden lg:flex items-center space-x-3 pl-2 ml-2 border-l border-slate-200">
              <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-slate-700 to-slate-800 text-white font-semibold text-xs flex items-center justify-center">
                ${user.name ? user.name.charAt(0).toUpperCase() : 'A'}
              </div>
              <div class="text-left">
                <div class="text-sm font-semibold text-slate-700 leading-tight">${user.name || 'Admin'}</div>
                <div class="text-[11px] text-slate-400 leading-tight">${user.role || 'Administrator'}</div>
              </div>
            </div>
          </div>
        </div>
      </header>
    `;
  },

  // ============================================
  // STAT CARDS
  // ============================================
  
  /**
   * Render stat card
   * @param {object} options - { label, value, change, changeType, icon }
   * @returns {string} HTML string
   */
  renderStatCard({ label, value, change, changeType = 'neutral', icon }) {
    const changeColors = {
      positive: 'text-emerald-600',
      negative: 'text-red-600',
      neutral: 'text-amber-600'
    };

    return `
      <div class="stat-card">
        <div class="flex items-start justify-between">
          <div>
            <div class="stat-card-label">${label}</div>
            <div class="stat-card-value">${value}</div>
            ${change ? `<div class="stat-card-change ${changeColors[changeType]}">${change}</div>` : ''}
          </div>
          ${icon ? `<div class="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center"><span class="w-5 h-5">${this.icons[icon] || ''}</span></div>` : ''}
        </div>
      </div>
    `;
  },

  // ============================================
  // TABLES
  // ============================================
  
  /**
   * Render table
   * @param {object} options - { headers, rows, emptyMessage }
   * @returns {string} HTML string
   */
  renderTable({ headers, rows, emptyMessage = 'Tidak ada data' }) {
    if (!rows || rows.length === 0) {
      return `
        <div class="bg-white rounded-lg border border-slate-200 p-8 text-center">
          <p class="text-slate-500">${emptyMessage}</p>
        </div>
      `;
    }

    const headerHtml = headers.map(h => `
      <th class="py-3 px-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider ${h.align === 'right' ? 'text-right' : ''} ${h.align === 'center' ? 'text-center' : ''}">
        ${h.label}
      </th>
    `).join('');

    const rowsHtml = rows.map(row => `
      <tr class="table-row-hover border-b border-slate-100 last:border-0">
        ${row.map((cell, i) => `
          <td class="py-3 px-4 text-sm ${headers[i]?.align === 'right' ? 'text-right' : ''} ${headers[i]?.align === 'center' ? 'text-center' : ''}">
            ${cell}
          </td>
        `).join('')}
      </tr>
    `).join('');

    return `
      <div class="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-slate-50 border-b border-slate-200">
              <tr>${headerHtml}</tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  // ============================================
  // PAGINATION
  // ============================================
  
  /**
   * Render pagination
   * @param {object} options - { currentPage, totalPages, totalItems, itemsPerPage, onPageChange }
   * @returns {string} HTML string
   */
  renderPagination({ currentPage, totalPages, totalItems, itemsPerPage }) {
    if (totalPages <= 1) return '';

    const start = (currentPage - 1) * itemsPerPage + 1;
    const end = Math.min(currentPage * itemsPerPage, totalItems);

    let pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    } else {
      if (currentPage <= 3) {
        pages = [1, 2, 3, 4, '...', totalPages];
      } else if (currentPage >= totalPages - 2) {
        pages = [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
      } else {
        pages = [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
      }
    }

    const pagesHtml = pages.map(page => {
      if (page === '...') {
        return `<span class="px-2 text-slate-400">...</span>`;
      }
      return `
        <button class="pagination-btn ${page === currentPage ? 'active' : ''}" 
                onclick="handlePageChange(${page})" 
                ${page === currentPage ? 'disabled' : ''}>
          ${page}
        </button>
      `;
    }).join('');

    return `
      <div class="flex items-center justify-between mt-4 pt-4 border-t border-slate-200">
        <div class="text-sm text-slate-500">
          Menampilkan ${start}-${end} dari ${totalItems} data
        </div>
        <div class="pagination">
          <button class="pagination-btn" onclick="handlePageChange(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
            <span class="w-4 h-4">${this.icons.chevronLeft}</span>
          </button>
          ${pagesHtml}
          <button class="pagination-btn" onclick="handlePageChange(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>
            <span class="w-4 h-4">${this.icons.chevronRight}</span>
          </button>
        </div>
      </div>
    `;
  },

  // ============================================
  // BADGES
  // ============================================
  
  /**
   * Render status badge
   * @param {string} status - active, inactive, disabled
   * @returns {string} HTML string
   */
  renderStatusBadge(status) {
    const badges = {
      active: { label: 'Aktif', class: 'badge-active' },
      inactive: { label: 'Belum Aktif', class: 'badge-inactive' },
      disabled: { label: 'Dinonaktifkan', class: 'badge-disabled' }
    };

    const badge = badges[status] || badges.inactive;
    return `<span class="badge ${badge.class}">${badge.label}</span>`;
  },

  // ============================================
  // MODALS
  // ============================================
  
  /**
   * Show modal
   * @param {object} options - { id, title, content, footer, size }
   */
  showModal({ id = 'modal', title, content, footer = '', size = 'md' }) {
    const sizes = {
      sm: 'max-w-sm',
      md: 'max-w-lg',
      lg: 'max-w-2xl',
      xl: 'max-w-4xl'
    };

    const modalHtml = `
      <div class="modal-overlay active" id="${id}" onclick="Components.closeModal('${id}', event)">
        <div class="modal ${sizes[size]}" onclick="event.stopPropagation()">
          <div class="modal-header">
            <h3 class="modal-title">${title}</h3>
            <button class="modal-close" onclick="Components.closeModal('${id}')">
              <span class="w-5 h-5">${this.icons.x}</span>
            </button>
          </div>
          <div class="modal-body">
            ${content}
          </div>
          ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
        </div>
      </div>
    `;

    // Remove existing modal with same id
    const existing = document.getElementById(id);
    if (existing) existing.remove();

    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  },

  /**
   * Close modal
   * @param {string} id - Modal ID
   * @param {Event} event - Click event (optional)
   */
  closeModal(id, event) {
    if (event && event.target !== event.currentTarget) return;
    
    const modal = document.getElementById(id);
    if (modal) {
      modal.classList.remove('active');
      setTimeout(() => modal.remove(), 200);
    }
  },

  // ============================================
  // TOAST NOTIFICATIONS
  // ============================================
  
  /**
   * Show toast notification
   * @param {string} message 
   * @param {string} type - success, error, warning, info
   * @param {number} duration - Duration in ms
   */
  showToast(message, type = 'info', duration = 3000) {
    // Create container if not exists
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    // Create unique ID for this toast
    const toastId = 'toast-' + Date.now();

    // Create toast element
    const toast = document.createElement('div');
    toast.id = toastId;
    toast.className = `toast toast-${type}`;
    
    // Icon SVGs
    const iconSvgs = {
      success: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>`,
      error: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="15" x2="9" y1="9" y2="15"></line>
        <line x1="9" x2="15" y1="9" y2="15"></line>
      </svg>`,
      warning: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" x2="12" y1="8" y2="12"></line>
        <line x1="12" x2="12.01" y1="16" y2="16"></line>
      </svg>`,
      info: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" x2="12" y1="16" y2="12"></line>
        <line x1="12" x2="12.01" y1="8" y2="8"></line>
      </svg>`
    };

    const closeSvg = `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <line x1="18" x2="6" y1="6" y2="18"></line>
      <line x1="6" x2="18" y1="6" y2="18"></line>
    </svg>`;

    toast.innerHTML = `
      <div class="toast-icon">${iconSvgs[type] || iconSvgs.info}</div>
      <div class="toast-message">${message}</div>
      <button type="button" class="toast-close" aria-label="Tutup">
        ${closeSvg}
      </button>
    `;

    // Add click handler for close button
    toast.querySelector('.toast-close').addEventListener('click', () => {
      this.removeToast(toastId);
    });

    container.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
      toast.classList.add('toast-show');
    });

    // Auto remove
    if (duration > 0) {
      setTimeout(() => {
        this.removeToast(toastId);
      }, duration);
    }

    return toastId;
  },

  /**
   * Remove toast by ID
   * @param {string} toastId 
   */
  removeToast(toastId) {
    const toast = document.getElementById(toastId);
    if (toast) {
      toast.classList.add('toast-hide');
      setTimeout(() => {
        toast.remove();
        // Remove container if empty
        const container = document.getElementById('toastContainer');
        if (container && container.children.length === 0) {
          container.remove();
        }
      }, 300);
    }
  },

  // ============================================
  // CONFIRM DIALOG
  // ============================================
  
  /**
   * Show confirm dialog
   * @param {object} options - { title, message, confirmText, cancelText, onConfirm, onCancel, type }
   */
  showConfirm({ title, message, confirmText = 'Ya', cancelText = 'Batal', onConfirm, onCancel, type = 'warning' }) {
    const colors = {
      warning: 'btn-danger',
      info: 'btn-primary'
    };

    const content = `<p class="text-slate-600">${message}</p>`;
    const footer = `
      <button class="btn btn-secondary" onclick="Components.closeModal('confirmModal'); ${onCancel ? 'onCancel()' : ''}">
        ${cancelText}
      </button>
      <button class="btn ${colors[type]}" onclick="Components.closeModal('confirmModal'); (${onConfirm})()">
        ${confirmText}
      </button>
    `;

    this.showModal({
      id: 'confirmModal',
      title,
      content,
      footer,
      size: 'sm'
    });
  },

  // ============================================
  // LOADING
  // ============================================
  
  /**
   * Show loading overlay
   * @param {string} message 
   */
  showLoading(message = 'Memuat...') {
    const html = `
      <div class="fixed inset-0 bg-white/80 z-50 flex items-center justify-center" id="loadingOverlay">
        <div class="text-center">
          <div class="spinner mx-auto mb-3" style="width: 40px; height: 40px; border-width: 3px;"></div>
          <p class="text-slate-600">${message}</p>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
  },

  /**
   * Hide loading overlay
   */
  hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) overlay.remove();
  },

  // ============================================
  // SKELETON LOADING
  // ============================================

  /**
   * Render skeleton stat cards
   * @param {number} count - Jumlah skeleton cards
   * @returns {string} HTML string
   */
  renderSkeletonStats(count = 4) {
    let html = '';
    for (let i = 0; i < count; i++) {
      html += `
        <div class="skeleton-stat-card">
          <div class="skeleton skeleton-text-sm w-20 mb-2"></div>
          <div class="skeleton skeleton-title w-16 mb-2"></div>
          <div class="skeleton skeleton-text-sm w-24"></div>
        </div>
      `;
    }
    return html;
  },

  /**
   * Render skeleton table rows
   * @param {number} rows - Jumlah baris
   * @param {number} cols - Jumlah kolom
   * @returns {string} HTML string
   */
  renderSkeletonTable(rows = 5, cols = 6) {
    let rowsHtml = '';
    for (let i = 0; i < rows; i++) {
      let colsHtml = '';
      for (let j = 0; j < cols; j++) {
        const width = j === 0 ? 'w-8' : j === cols - 1 ? 'w-20' : 'w-24';
        colsHtml += `<td class="py-3 px-4"><div class="skeleton skeleton-text ${width}"></div></td>`;
      }
      rowsHtml += `<tr class="border-b border-slate-100">${colsHtml}</tr>`;
    }
    
    return `
      <table class="w-full">
        <thead class="bg-slate-50 border-b border-slate-200">
          <tr>
            ${Array(cols).fill('<th class="py-3 px-4"><div class="skeleton skeleton-text-sm w-16"></div></th>').join('')}
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>
    `;
  },

  /**
   * Render skeleton mobile cards
   * @param {number} count - Jumlah cards
   * @returns {string} HTML string
   */
  renderSkeletonMobileCards(count = 5) {
    let html = '';
    for (let i = 0; i < count; i++) {
      html += `
        <div class="skeleton-mobile-card">
          <div class="flex items-start justify-between mb-3">
            <div class="flex items-center space-x-3">
              <div class="skeleton w-10 h-10 rounded-lg"></div>
              <div>
                <div class="skeleton skeleton-text w-24 mb-1.5"></div>
                <div class="skeleton skeleton-text-sm w-20"></div>
              </div>
            </div>
            <div class="skeleton skeleton-badge"></div>
          </div>
          <div class="space-y-2">
            <div class="flex justify-between">
              <div class="skeleton skeleton-text-sm w-12"></div>
              <div class="skeleton skeleton-text w-28"></div>
            </div>
            <div class="flex justify-between">
              <div class="skeleton skeleton-text-sm w-16"></div>
              <div class="skeleton skeleton-text w-20"></div>
            </div>
          </div>
          <div class="flex justify-end space-x-2 mt-3 pt-3 border-t border-slate-100">
            <div class="skeleton w-16 h-7 rounded-lg"></div>
            <div class="skeleton w-20 h-7 rounded-lg"></div>
          </div>
        </div>
      `;
    }
    return html;
  },

  /**
   * Render skeleton activity timeline
   * @param {number} count - Jumlah items
   * @returns {string} HTML string
   */
  renderSkeletonTimeline(count = 5) {
    let html = `
      <div class="px-4 sm:px-5 py-2 sm:py-3 bg-slate-50">
        <div class="skeleton skeleton-text-sm w-40"></div>
      </div>
    `;
    
    for (let i = 0; i < count; i++) {
      html += `
        <div class="px-4 sm:px-5 py-3 sm:py-4 flex items-start space-x-3 sm:space-x-4">
          <div class="skeleton w-8 h-8 sm:w-10 sm:h-10 rounded-full flex-shrink-0"></div>
          <div class="flex-1 min-w-0">
            <div class="skeleton skeleton-text w-3/4 mb-2"></div>
            <div class="flex items-center space-x-2">
              <div class="skeleton skeleton-text-sm w-12"></div>
              <div class="skeleton skeleton-text-sm w-20"></div>
            </div>
          </div>
          <div class="skeleton skeleton-badge hidden sm:block"></div>
        </div>
      `;
    }
    return html;
  },

  /**
   * Render skeleton dashboard
   * @returns {string} HTML string
   */
  renderSkeletonDashboard() {
    return `
      <!-- Stats Skeleton -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        ${this.renderSkeletonStats(4)}
      </div>
      
      <!-- Content Skeleton -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <!-- Table Skeleton -->
        <div class="lg:col-span-2">
          <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div class="skeleton skeleton-text w-32"></div>
              <div class="skeleton skeleton-text-sm w-20"></div>
            </div>
            <div class="overflow-x-auto">
              ${this.renderSkeletonTable(5, 4)}
            </div>
          </div>
        </div>
        
        <!-- Chart Skeleton -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div class="skeleton skeleton-text w-24 mb-4"></div>
            <div class="flex justify-center mb-4">
              <div class="skeleton w-32 h-32 rounded-full"></div>
            </div>
            <div class="space-y-3">
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-2">
                  <div class="skeleton w-3 h-3 rounded-full"></div>
                  <div class="skeleton skeleton-text-sm w-16"></div>
                </div>
                <div class="skeleton skeleton-text w-8"></div>
              </div>
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-2">
                  <div class="skeleton w-3 h-3 rounded-full"></div>
                  <div class="skeleton skeleton-text-sm w-20"></div>
                </div>
                <div class="skeleton skeleton-text w-8"></div>
              </div>
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-2">
                  <div class="skeleton w-3 h-3 rounded-full"></div>
                  <div class="skeleton skeleton-text-sm w-24"></div>
                </div>
                <div class="skeleton skeleton-text w-8"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  /**
   * Render skeleton card preview (untuk halaman aktivasi)
   * @returns {string} HTML string
   */
  renderSkeletonCardPreview() {
    return `
      <div class="skeleton w-full aspect-[1.6/1] rounded-xl mb-4"></div>
      <div class="space-y-3">
        <div class="flex items-center justify-between py-2 border-b border-slate-100">
          <div class="skeleton skeleton-text-sm w-12"></div>
          <div class="skeleton skeleton-text w-24"></div>
        </div>
        <div class="flex items-center justify-between py-2 border-b border-slate-100">
          <div class="skeleton skeleton-text-sm w-20"></div>
          <div class="skeleton skeleton-text w-32"></div>
        </div>
        <div class="flex items-center justify-between py-2">
          <div class="skeleton skeleton-text-sm w-12"></div>
          <div class="skeleton skeleton-badge"></div>
        </div>
      </div>
    `;
  },

  /**
   * Show skeleton in container
   * @param {string} containerId - ID container
   * @param {string} type - Tipe skeleton: 'stats', 'table', 'cards', 'timeline', 'dashboard'
   * @param {object} options - Opsi tambahan
   */
  showSkeleton(containerId, type, options = {}) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let html = '';
    switch (type) {
      case 'stats':
        html = this.renderSkeletonStats(options.count || 4);
        break;
      case 'table':
        html = this.renderSkeletonTable(options.rows || 5, options.cols || 6);
        break;
      case 'cards':
        html = this.renderSkeletonMobileCards(options.count || 5);
        break;
      case 'timeline':
        html = this.renderSkeletonTimeline(options.count || 5);
        break;
      case 'dashboard':
        html = this.renderSkeletonDashboard();
        break;
      case 'card-preview':
        html = this.renderSkeletonCardPreview();
        break;
      default:
        html = this.renderSkeletonTable();
    }

    container.innerHTML = html;
  }
};

// Export untuk penggunaan module (opsional)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Components;
}
