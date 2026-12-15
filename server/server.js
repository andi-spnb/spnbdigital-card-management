/**
 * SPNBDigital - Server Entry Point
 * Menjalankan aplikasi Express
 */

const app = require('./app');
const config = require('./config/app.config');
const { testConnection, syncDatabase } = require('./models');

// ===========================================
// TRUST PROXY
// ===========================================
// Wajib saat dijalankan di belakang reverse proxy (Dokploy, Traefik, nginx).
// Tanpa ini, Express tidak percaya header X-Forwarded-Proto sehingga
// session cookie `secure: true` tidak terkirim saat request datang via HTTPS.
// Tanpa ini juga, req.ip dianggap IP Traefik (rate limit menyalip satu IP).
app.set('trust proxy', 1);

// Start server
const startServer = async () => {
  try {
    console.log('🚀 Starting SPNBDigital Card Management System...');
    console.log(`📍 Environment: ${config.app.env}`);
    console.log(`🛡️  Trust Proxy: ${app.get('trust proxy')}`);

    // Test database connection
    console.log('\n📦 Connecting to database...');
    await testConnection();

    // Sync database (only in development)
    if (config.app.env === 'development') {
      console.log('\n🔄 Syncing database models...');
      await syncDatabase({ alter: true });
    }

    // Start Express server
    const PORT = config.app.port;
    app.listen(PORT, () => {
      console.log('\n' + '='.repeat(50));
      console.log(`✅ Server running on port ${PORT}`);
      console.log(`🌐 URL: ${config.app.url}`);
      console.log(`📱 Public URL: ${config.app.publicUrl}`);
      console.log('='.repeat(50));
      console.log('\n📋 Available endpoints:');
      console.log(`   GET  ${config.app.url}/api/health - Health check`);
      console.log(`   GET  ${config.app.url}/login - Login page`);
      console.log(`   GET  ${config.app.url}/dashboard - Dashboard`);
      console.log(`   GET  ${config.app.url}/c/:token - Card redirect`);
      console.log('\n⏳ Waiting for requests...\n');
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('\n🛑 SIGTERM received. Shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\n🛑 SIGINT received. Shutting down gracefully...');
  process.exit(0);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

// Start the server
startServer();
