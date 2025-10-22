const mysql = require('mysql2/promise');
const { randomUUID } = require('crypto');

async function addMenuItems() {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    port: 8889,
    user: 'root',
    password: 'root',
    database: 'ajans1_db'
  });

  try {
    console.log('📦 Bağlantı kuruldu...');
    
    // Ana Menü ID'sini al
    const [menus] = await connection.execute(
      "SELECT id FROM menus WHERE slug = 'main-menu'"
    );
    
    if (menus.length === 0) {
      console.error('❌ Ana Menü bulunamadı!');
      return;
    }
    
    const mainMenuId = menus[0].id;
    console.log('✅ Ana Menü bulundu:', mainMenuId);
    
    // Sayfaları al
    const [pages] = await connection.execute(
      "SELECT id, title, slug FROM pages WHERE is_active = true ORDER BY display_order ASC"
    );
    
    console.log(`📄 ${pages.length} sayfa bulundu\n`);
    
    // Ana menü öğelerini ekle
    const items = [
      // Ana sayfa linklerini ekle
      ...pages.map((page, index) => ({
        id: randomUUID(),
        menu_id: mainMenuId,
        page_id: page.id,
        label: page.title,
        url: null,
        parent_id: null,
        display_order: index,
        is_active: true
      }))
    ];
    
    // Ekle
    for (const item of items) {
      await connection.execute(`
        INSERT INTO menu_items (id, menu_id, page_id, label, url, parent_id, display_order, is_active)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        item.id,
        item.menu_id,
        item.page_id,
        item.label,
        item.url,
        item.parent_id,
        item.display_order,
        item.is_active
      ]);
      
      console.log(`✅ Eklendi: ${item.label}`);
    }
    
    console.log(`\n🎉 ${items.length} menü öğesi başarıyla eklendi!`);
    
  } catch (error) {
    console.error('❌ Hata:', error.message);
    throw error;
  } finally {
    await connection.end();
  }
}

addMenuItems()
  .then(() => {
    console.log('\n✨ İşlem tamamlandı!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 İşlem başarısız:', error);
    process.exit(1);
  });

