const mysql = require('mysql2/promise');

async function fixPageOrder() {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    port: 8889,
    user: 'root',
    password: 'root',
    database: 'ajans1_db'
  });

  try {
    console.log('📦 Bağlantı kuruldu...');
    console.log('🔄 Sayfa sıraları güncelleniyor...\n');
    
    // Sayfa sıraları
    const pageOrder = [
      { slug: 'hakkimizda', order: 1 },
      { slug: 'hizmetlerimiz', order: 2 },
      { slug: 'e-ticaret', order: 3 },
      { slug: 'sss', order: 4 },
      { slug: 'iletisim', order: 5 }
    ];

    for (const page of pageOrder) {
      await connection.execute(
        'UPDATE pages SET display_order = ? WHERE slug = ?',
        [page.order, page.slug]
      );
      console.log(`  ✅ ${page.slug.padEnd(15)} → Sıra: ${page.order}`);
    }
    
    console.log('\n✅ Sayfa sıraları güncellendi!');
    
  } catch (error) {
    console.error('❌ Hata:', error.message);
    throw error;
  } finally {
    await connection.end();
  }
}

fixPageOrder()
  .then(() => {
    console.log('\n✨ İşlem tamamlandı!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 İşlem başarısız:', error);
    process.exit(1);
  });

