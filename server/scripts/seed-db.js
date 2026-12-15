/**
 * SPNBDigital - Database Seed Script
 * Mengisi data awal untuk development
 */

const { User, Batch, Card, ClaimCode, Store, testConnection, syncDatabase } = require('../models');

// Helper: Generate random string
function generateToken(length = 9) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Helper: Generate claim code (6 karakter uppercase)
function generateClaimCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

async function main() {
  console.log('🌱 SPNBDigital - Database Seeder');
  console.log('='.repeat(40));

  try {
    // Test connection
    await testConnection();

    // Sync database
    await syncDatabase({ alter: true });

    console.log('\n📦 Seeding data...\n');

    // ============================================
    // 1. CREATE USERS
    // ============================================
    let adminUser;
    const existingAdmin = await User.findByUsername('admin');
    
    if (existingAdmin) {
      console.log('ℹ️  Admin user sudah ada, skip...');
      adminUser = existingAdmin;
    } else {
      adminUser = await User.create({
        username: 'admin',
        password_hash: 'admin123', // Will be hashed by beforeCreate hook
        name: 'Administrator',
        role: 'superadmin',
        is_active: true
      });
      console.log('✅ Admin user created:');
      console.log(`   Username: admin`);
      console.log(`   Password: admin123`);
      console.log(`   Role: ${adminUser.role}`);
    }

    // Create demo admin
    const existingDemo = await User.findByUsername('demo');
    
    if (existingDemo) {
      console.log('ℹ️  Demo user sudah ada, skip...');
    } else {
      const demo = await User.create({
        username: 'demo',
        password_hash: 'demo123',
        name: 'Demo User',
        role: 'admin',
        is_active: true
      });
      console.log('✅ Demo user created:');
      console.log(`   Username: demo`);
      console.log(`   Password: demo123`);
      console.log(`   Role: ${demo.role}`);
    }

    // ============================================
    // 2. CREATE SAMPLE STORES
    // ============================================
    console.log('\n📍 Creating sample stores...');
    
    const storesData = [
      { name: 'Toko Elektronik Jaya', owner_name: 'Budi Santoso', whatsapp: '081234567890', address: 'Jl. Sudirman No. 123, Jakarta', google_review_url: 'https://g.page/r/CZxxxxxxxxxx/review', is_verified: true },
      { name: 'Apotek Sehat Selalu', owner_name: 'Siti Rahayu', whatsapp: '081234567891', address: 'Jl. Gatot Subroto No. 45, Bandung', google_review_url: 'https://g.page/r/CYxxxxxxxxxx/review', is_verified: true },
      { name: 'Cafe Kopi Nikmat', owner_name: 'Ahmad Wijaya', whatsapp: '081234567892', address: 'Jl. Malioboro No. 78, Yogyakarta', google_review_url: 'https://g.page/r/CXxxxxxxxxxx/review', is_verified: true },
    ];

    const stores = [];
    for (const storeData of storesData) {
      const existingStore = await Store.findOne({ where: { name: storeData.name } });
      if (!existingStore) {
        const store = await Store.create(storeData);
        stores.push(store);
        console.log(`   ✅ Store: ${store.name}`);
      } else {
        stores.push(existingStore);
        console.log(`   ℹ️  Store sudah ada: ${existingStore.name}`);
      }
    }

    // ============================================
    // 3. CREATE SAMPLE BATCHES & CARDS
    // ============================================
    console.log('\n📦 Creating sample batches & cards...');

    const existingBatch = await Batch.findOne({ where: { batch_number: 'BATCH-2026-001' } });
    
    if (!existingBatch) {
      // Batch 1: 10 kartu, beberapa sudah diaktivasi
      const batch1 = await Batch.create({
        batch_number: 'BATCH-2026-001',
        quantity: 10,
        created_by: adminUser.id,
        notes: 'Batch pertama untuk testing',
        status: 'completed'
      });
      console.log(`   ✅ Batch: ${batch1.batch_number} (10 kartu)`);

      // Create cards for batch 1
      for (let i = 1; i <= 10; i++) {
        const cardId = `SPNB-${String(i).padStart(6, '0')}`;
        const publicToken = generateToken(9);
        
        // Kartu 1-3: Sudah diaktivasi
        // Kartu 4-8: Belum aktif (stock)
        // Kartu 9-10: Disabled
        let cardData = {
          card_id: cardId,
          public_token: publicToken,
          batch_id: batch1.id,
          sales_status: 'STOCK',
          activation_status: 'UNACTIVATED',
          access_status: 'ENABLED',
          qr_status: 'GENERATED',
          nfc_status: 'URL_READY'
        };

        if (i <= 3 && stores[i - 1]) {
          // Aktivasi ke store
          cardData.store_id = stores[i - 1].id;
          cardData.sales_status = 'SOLD';
          cardData.activation_status = 'ACTIVE';
          cardData.activated_at = new Date();
          cardData.sold_at = new Date();
        } else if (i >= 9) {
          // Disabled
          cardData.access_status = 'DISABLED';
          cardData.disabled_at = new Date();
          cardData.disabled_reason = 'Kartu rusak/hilang';
        }

        const card = await Card.create(cardData);
        
        // Create claim code
        await ClaimCode.create({
          card_id: card.id,
          code: generateClaimCode(),
          is_used: cardData.activation_status === 'ACTIVE'
        });
      }

      // Batch 2: 5 kartu, semua masih stock
      const batch2 = await Batch.create({
        batch_number: 'BATCH-2026-002',
        quantity: 5,
        created_by: adminUser.id,
        notes: 'Batch kedua - fresh stock',
        status: 'completed'
      });
      console.log(`   ✅ Batch: ${batch2.batch_number} (5 kartu)`);

      for (let i = 11; i <= 15; i++) {
        const cardId = `SPNB-${String(i).padStart(6, '0')}`;
        const publicToken = generateToken(9);
        
        const card = await Card.create({
          card_id: cardId,
          public_token: publicToken,
          batch_id: batch2.id,
          sales_status: 'STOCK',
          activation_status: 'UNACTIVATED',
          access_status: 'ENABLED',
          qr_status: 'GENERATED',
          nfc_status: 'URL_READY'
        });

        await ClaimCode.create({
          card_id: card.id,
          code: generateClaimCode(),
          is_used: false
        });
      }

      console.log('   ✅ Total 15 kartu berhasil dibuat');
    } else {
      console.log('   ℹ️  Batch sudah ada, skip...');
    }

    // ============================================
    // SUMMARY
    // ============================================
    console.log('\n' + '='.repeat(40));
    console.log('✅ Seeding selesai!');
    console.log('\n📋 Kredensial Login:');
    console.log('   Admin  : admin / admin123');
    console.log('   Demo   : demo / demo123');
    console.log('   Auth Code: SPNB2026');
    console.log('\n📦 Sample Data:');
    console.log('   - 3 Toko');
    console.log('   - 2 Batch (15 kartu total)');
    console.log('   - 3 kartu aktif, 10 stock, 2 disabled');
    console.log('\n🔗 Test URL:');
    console.log('   http://localhost:3000/api/batches/1/qr/download');
    console.log('   (Login dulu via /login)');
    console.log('='.repeat(40));

    process.exit(0);

  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

main();
