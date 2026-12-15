/**
 * SPNBDigital - Database Reset Script
 * Reset database (HATI-HATI: Menghapus semua data!)
 */

const readline = require('readline');
const { testConnection, syncDatabase } = require('../models');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function main() {
  console.log('⚠️  SPNBDigital - Database Reset');
  console.log('='.repeat(40));
  console.log('PERINGATAN: Script ini akan MENGHAPUS SEMUA DATA!');
  console.log('='.repeat(40));

  rl.question('\nKetik "RESET" untuk melanjutkan: ', async (answer) => {
    if (answer !== 'RESET') {
      console.log('❌ Dibatalkan.');
      process.exit(0);
    }

    try {
      // Test connection
      await testConnection();

      console.log('\n🔄 Mereset database...');

      // Force sync (drops all tables)
      await syncDatabase({ force: true });

      console.log('✅ Database berhasil direset!');
      console.log('\n💡 Jalankan "npm run db:seed" untuk mengisi data awal.');

      process.exit(0);

    } catch (error) {
      console.error('❌ Error:', error.message);
      process.exit(1);
    }
  });
}

main();
