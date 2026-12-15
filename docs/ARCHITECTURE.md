# ARCHITECTURE.md — Arsitektur Sistem
# SPNBDigital Google Review Card Management System

**Versi**: 2.0  
**Tanggal**: 2026-10-15

---

## 1. OVERVIEW ARSITEKTUR

```
┌─────────────────────────────────────────────────────────────────────┐
│                           CLIENTS                                    │
├─────────────────┬─────────────────┬─────────────────────────────────┤
│   Admin Panel   │  Owner Portal   │      Public (Scan QR/NFC)       │
│   (Browser)     │   (Browser)     │         (Mobile/Browser)        │
└────────┬────────┴────────┬────────┴────────────────┬────────────────┘
         │                 │                         │
         ▼                 ▼                         ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        NGINX / REVERSE PROXY                         │
│                      (card.spnbdigital.id)                          │
└─────────────────────────────────┬───────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────┐
│                       NODE.JS + EXPRESS                              │
│                         (Backend API)                                │
├─────────────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐            │
│  │  Routes  │  │Controllers│  │ Services │  │  Utils   │            │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘            │
│       │             │             │             │                    │
│       ▼             ▼             ▼             ▼                    │
│  ┌─────────────────────────────────────────────────────────┐       │
│  │                    MIDDLEWARE                            │       │
│  │  (Auth, Rate Limit, Validation, Error Handler)          │       │
│  └─────────────────────────────────────────────────────────┘       │
└─────────────────────────────────┬───────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         SEQUELIZE ORM                                │
└─────────────────────────────────┬───────────────────────────────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    ▼                           ▼
            ┌──────────────┐           ┌──────────────┐
            │   SQLite     │           │    MySQL     │
            │ (Development)│           │ (Production) │
            └──────────────┘           └──────────────┘
```

---

## 2. STACK TEKNOLOGI

### 2.1 Backend
| Komponen | Teknologi | Versi |
|----------|-----------|-------|
| Runtime | Node.js | 18+ LTS |
| Framework | Express.js | 4.x |
| ORM | Sequelize | 6.x |
| Validation | express-validator | 7.x |
| Authentication | express-session | 1.x |
| Password Hashing | bcryptjs | 2.x |
| QR Generator | qrcode | 1.x |
| UUID | uuid | 9.x |
| Rate Limiting | express-rate-limit | 7.x |
| Security | helmet | 7.x |
| CORS | cors | 2.x |
| Logging | morgan | 1.x |
| Environment | dotenv | 16.x |

### 2.2 Database
| Environment | Database | Keterangan |
|-------------|----------|------------|
| Development | SQLite | File-based, mudah setup |
| Production | MySQL 8.0 | Shared hosting compatible |

### 2.3 Frontend
| Komponen | Teknologi |
|----------|-----------|
| Markup | HTML5 Semantic |
| Styling | Tailwind CSS 3.x (CDN) |
| JavaScript | Vanilla ES6+ |
| Icons | Heroicons (inline SVG) |
| Fonts | Plus Jakarta Sans, Inter |

---

## 3. STRUKTUR DIREKTORI

```
C:\spnb\Google Ratting\
│
├── index.html                    # SHOWCASE - TIDAK DIUBAH
├── package.json                  # NPM dependencies
├── package-lock.json
├── .env                          # Environment variables (git ignored)
├── .env.example                  # Template environment
├── .gitignore
├── AGENTS.md                     # Aturan agent
│
├── server/                       # ══════ BACKEND ══════
│   │
│   ├── app.js                    # Express app setup
│   ├── server.js                 # Entry point
│   │
│   ├── config/
│   │   ├── database.js           # Sequelize connection
│   │   ├── app.config.js         # App configuration
│   │   └── session.config.js     # Session configuration
│   │
│   ├── models/                   # Sequelize Models
│   │   ├── index.js              # Model loader & associations
│   │   ├── User.js
│   │   ├── Batch.js
│   │   ├── Card.js
│   │   ├── ClaimCode.js
│   │   ├── Store.js
│   │   ├── ManagementToken.js
│   │   ├── AuditLog.js
│   │   └── Order.js
│   │
│   ├── controllers/              # Request Handlers
│   │   ├── authController.js
│   │   ├── cardController.js
│   │   ├── batchController.js
│   │   ├── storeController.js
│   │   ├── qrController.js
│   │   ├── publicController.js
│   │   ├── ownerController.js
│   │   ├── dashboardController.js
│   │   └── auditController.js
│   │
│   ├── routes/                   # API Routes
│   │   ├── index.js              # Route aggregator
│   │   ├── auth.routes.js
│   │   ├── card.routes.js
│   │   ├── batch.routes.js
│   │   ├── store.routes.js
│   │   ├── qr.routes.js
│   │   ├── public.routes.js
│   │   ├── owner.routes.js
│   │   └── dashboard.routes.js
│   │
│   ├── middleware/               # Express Middleware
│   │   ├── auth.middleware.js    # Session auth check
│   │   ├── authCode.middleware.js # Authorization code verify
│   │   ├── rateLimiter.js        # Rate limiting
│   │   ├── validator.js          # Input validation
│   │   └── errorHandler.js       # Global error handler
│   │
│   ├── services/                 # Business Logic
│   │   ├── cardService.js        # Card generation logic
│   │   ├── activationService.js  # Activation logic
│   │   ├── qrService.js          # QR code generation
│   │   └── auditService.js       # Audit logging
│   │
│   └── utils/                    # Helper Functions
│       ├── tokenGenerator.js     # Generate tokens & codes
│       ├── urlValidator.js       # Google Review URL validator
│       ├── responseHelper.js     # Standard API responses
│       └── constants.js          # App constants
│
├── database/                     # ══════ DATABASE ══════
│   ├── spnb_dev.sqlite          # SQLite file (dev)
│   ├── migrations/               # Sequelize migrations
│   └── seeders/                  # Seed data
│
├── public/                       # ══════ STATIC FILES ══════
│   ├── qrcodes/                  # Generated QR images
│   │   └── .gitkeep
│   └── exports/                  # Export files (temp)
│       └── .gitkeep
│
├── app/                          # ══════ FRONTEND PAGES ══════
│   ├── login.html
│   ├── dashboard.html
│   ├── kartu.html
│   ├── kartu-buat.html           # NEW: Buat kartu massal
│   ├── batch.html                # NEW: Daftar batch
│   ├── batch-detail.html         # NEW: Detail batch
│   ├── toko.html
│   ├── aktivasi-publik.html      # NEW: Form aktivasi pelanggan
│   ├── aktivasi-sukses.html      # NEW: Sukses aktivasi
│   ├── owner-portal.html         # NEW: Portal pemilik
│   ├── riwayat.html
│   ├── generator-qr.html
│   ├── pengaturan.html
│   └── redirect.html
│
├── assets/                       # ══════ FRONTEND ASSETS ══════
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── api.js                # NEW: API client
│   │   ├── auth.js               # Updated: Use API
│   │   ├── app.js
│   │   ├── components.js
│   │   ├── utils.js
│   │   └── data.js               # Deprecated: Will use API
│   └── images/
│       ├── logo.png
│       └── mockup.jpeg
│
└── docs/                         # ══════ DOCUMENTATION ══════
    ├── PRD.md
    ├── ARCHITECTURE.md           # This file
    ├── TASKS.md
    ├── PROGRESS.md
    ├── DECISIONS.md
    ├── TESTING.md
    └── UI_SPEC.md
```

---

## 4. DATABASE SCHEMA

### 4.1 Entity Relationship Diagram

```
┌─────────────┐       ┌─────────────┐
│   users     │       │   batches   │
├─────────────┤       ├─────────────┤
│ id (PK)     │       │ id (PK)     │
│ username    │◄──────│ created_by  │
│ password    │   1:N │ batch_number│
│ role        │       │ quantity    │
│ ...         │       │ ...         │
└─────────────┘       └──────┬──────┘
                             │
                             │ 1:N
                             ▼
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│   stores    │       │   cards     │       │ claim_codes │
├─────────────┤       ├─────────────┤       ├─────────────┤
│ id (PK)     │◄──────│ id (PK)     │──────►│ id (PK)     │
│ name        │  1:1  │ card_id     │  1:1  │ card_id(FK) │
│ owner_name  │       │ public_token│       │ code        │
│ whatsapp    │       │ batch_id(FK)│       │ is_used     │
│ google_url  │       │ store_id(FK)│       │ used_at     │
│ ...         │       │ sales_status│       └─────────────┘
└─────────────┘       │ activ_status│
                      │ ...         │       ┌─────────────┐
                      └──────┬──────┘       │mgmt_tokens  │
                             │              ├─────────────┤
                             │ 1:N          │ id (PK)     │
                             └─────────────►│ card_id(FK) │
                                            │ token_hash  │
                             ┌─────────────┐│ is_revoked  │
                             │ audit_logs  │└─────────────┘
                             ├─────────────┤
                             │ id (PK)     │
                             │ action      │
                             │ entity_type │
                             │ entity_id   │
                             │ user_id(FK) │
                             │ details     │
                             └─────────────┘
```

### 4.2 Index Strategy

```sql
-- Cards
CREATE INDEX idx_cards_public_token ON cards(public_token);
CREATE INDEX idx_cards_card_id ON cards(card_id);
CREATE INDEX idx_cards_batch_id ON cards(batch_id);
CREATE INDEX idx_cards_status ON cards(sales_status, activation_status);

-- Claim Codes
CREATE UNIQUE INDEX idx_claim_codes_code ON claim_codes(code);
CREATE INDEX idx_claim_codes_card ON claim_codes(card_id);

-- Management Tokens
CREATE INDEX idx_mgmt_tokens_hash ON management_tokens(token_hash);

-- Audit Logs
CREATE INDEX idx_audit_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_created ON audit_logs(created_at);
```

---

## 5. API DESIGN

### 5.1 Response Format

**Success Response:**
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 100
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Kode aktivasi tidak valid",
    "details": [ ... ]
  }
}
```

### 5.2 Authentication Flow

```
┌─────────┐     POST /api/auth/login      ┌─────────┐
│ Client  │ ──────────────────────────────► │ Server  │
│         │   { username, password }       │         │
│         │                                │         │
│         │ ◄────────────────────────────── │         │
│         │   Set-Cookie: session_id       │         │
│         │   { success: true, user: {...}}│         │
└─────────┘                                └─────────┘

Subsequent requests include session cookie automatically
```

### 5.3 Authorization Code Flow

```
┌─────────┐  POST /api/auth/verify-code   ┌─────────┐
│ Admin   │ ──────────────────────────────► │ Server  │
│         │   { code: "AUTH_CODE" }        │         │
│         │                                │         │
│         │ ◄────────────────────────────── │         │
│         │   { valid: true, token: "..." }│         │
│         │                                │         │
│         │  POST /api/cards/generate      │         │
│         │ ──────────────────────────────► │         │
│         │   Authorization: Bearer token  │         │
│         │   { quantity: 100 }            │         │
└─────────┘                                └─────────┘
```

---

## 6. SECURITY ARCHITECTURE

### 6.1 Layers of Security

```
┌────────────────────────────────────────────────────────┐
│                    Rate Limiting                        │
│              (express-rate-limit)                       │
├────────────────────────────────────────────────────────┤
│                   Security Headers                      │
│                     (helmet)                            │
├────────────────────────────────────────────────────────┤
│                   CORS Policy                           │
│                     (cors)                              │
├────────────────────────────────────────────────────────┤
│              Session Authentication                     │
│               (express-session)                         │
├────────────────────────────────────────────────────────┤
│             Authorization Code Check                    │
│            (for sensitive actions)                      │
├────────────────────────────────────────────────────────┤
│                Input Validation                         │
│              (express-validator)                        │
├────────────────────────────────────────────────────────┤
│                  SQL Injection                          │
│            (Sequelize parameterized)                    │
├────────────────────────────────────────────────────────┤
│                   XSS Prevention                        │
│              (output encoding)                          │
└────────────────────────────────────────────────────────┘
```

### 6.2 Token Security

| Token Type | Length | Charset | Storage | Lifetime |
|------------|--------|---------|---------|----------|
| Public Token | 8 | A-Z0-9 (no O,0,I,1,L) | Plain | Permanent |
| Claim Code | 8 | A-Z0-9 (no O,0,I,1,L) | Plain | Until used |
| Management Token | 32 | a-zA-Z0-9 | Hashed | 1 year |
| Session ID | 32 | hex | Server | 24 hours |
| Auth Code | 16+ | configured | .env | Rotate monthly |

---

## 7. DEPLOYMENT ARCHITECTURE

### 7.1 Development
```
Local Machine
├── Node.js server (port 3000)
├── SQLite database
└── Browser access: http://localhost:3000
```

### 7.2 Production (Shared Hosting)
```
Shared Hosting
├── Node.js (via cPanel Node.js Selector)
├── MySQL database
├── Domain: card.spnbdigital.id
└── SSL: Let's Encrypt
```

### 7.3 Environment Configuration

**Development (.env):**
```env
NODE_ENV=development
PORT=3000
APP_URL=http://localhost:3000
PUBLIC_URL=http://localhost:3000

DB_DIALECT=sqlite
DB_STORAGE=./database/spnb_dev.sqlite

SESSION_SECRET=dev-secret-key-change-in-production
ADMIN_AUTH_CODE=DEV-AUTH-CODE-123
```

**Production (.env):**
```env
NODE_ENV=production
PORT=3000
APP_URL=https://card.spnbdigital.id
PUBLIC_URL=https://card.spnbdigital.id

DB_DIALECT=mysql
DB_HOST=localhost
DB_NAME=spnbdigital_cards
DB_USER=spnbdigital_user
DB_PASS=secure-password-here

SESSION_SECRET=production-secret-key-very-long
ADMIN_AUTH_CODE=PRODUCTION-AUTH-CODE-SECURE
```

---

## 8. ERROR HANDLING

### 8.1 Error Codes

| Code | HTTP | Description |
|------|------|-------------|
| AUTH_REQUIRED | 401 | Login required |
| AUTH_INVALID | 401 | Invalid credentials |
| AUTH_CODE_INVALID | 403 | Invalid authorization code |
| FORBIDDEN | 403 | Access denied |
| NOT_FOUND | 404 | Resource not found |
| VALIDATION_ERROR | 400 | Input validation failed |
| CARD_ALREADY_ACTIVE | 400 | Card already activated |
| CLAIM_CODE_INVALID | 400 | Invalid claim code |
| CLAIM_CODE_USED | 400 | Claim code already used |
| URL_INVALID | 400 | Invalid Google Review URL |
| RATE_LIMIT | 429 | Too many requests |
| SERVER_ERROR | 500 | Internal server error |

### 8.2 Error Handler Middleware

```javascript
// server/middleware/errorHandler.js
const errorHandler = (err, req, res, next) => {
  console.error(err);
  
  const status = err.status || 500;
  const response = {
    success: false,
    error: {
      code: err.code || 'SERVER_ERROR',
      message: err.message || 'Terjadi kesalahan server'
    }
  };
  
  if (process.env.NODE_ENV === 'development') {
    response.error.stack = err.stack;
  }
  
  res.status(status).json(response);
};
```

---

## 9. LOGGING & MONITORING

### 9.1 Request Logging (Morgan)
```
:method :url :status :response-time ms - :res[content-length]
POST /api/cards/generate 201 234 ms - 1523
```

### 9.2 Audit Log Structure
```javascript
{
  action: 'CARD_ACTIVATED',
  entity_type: 'card',
  entity_id: 123,
  user_id: null, // null for public actions
  ip_address: '192.168.1.1',
  user_agent: 'Mozilla/5.0...',
  details: {
    card_id: 'SPNB-00001',
    store_name: 'Toko ABC',
    claim_code: 'ABC12345' // masked in logs
  },
  created_at: '2026-10-15T10:30:00Z'
}
```

---

## 10. SCALABILITY CONSIDERATIONS

### 10.1 Current Limits (Shared Hosting)
- Max concurrent connections: ~50
- Database size: Limited by hosting
- File storage: Limited by hosting
- Suitable for: < 10,000 cards

### 10.2 Future Scaling Options
1. **VPS Migration**: More resources
2. **Database**: MySQL clustering
3. **CDN**: For static assets
4. **Queue**: Bull/Redis for batch jobs
5. **Caching**: Redis for frequent queries

---

*Dokumen ini dibuat: 2026-10-15*
*Terakhir diperbarui: 2026-10-15*
