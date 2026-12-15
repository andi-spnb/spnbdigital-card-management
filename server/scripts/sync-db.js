/**
 * SPNBDigital - Database Sync Script
 * Sinkronisasi model dengan database
 */

const { testConnection, syncDatabase } = require('../models');

async function main() {
  console.log('🔄 SPNBDigital - Database Sync');
  console.log('='.repeat(40));

  try {
    // Test connection
    await testConnection();

    // Sync database
    const forceSync = process.argv.includes('--force');
    
    if (forceSync) {
      console.log('⚠️  WARNING: Force sync akan menghapus semua data!');
      console.log('   Menunggu 3 detik...');
      await new Promise(resolve => setTimeout(resolve, 3000));
    }

    await syncDatabase({ 
      force: forceSync,
      alter: !forceSync 
    });

    console.log('\n✅ Database sync selesai!');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

main();
