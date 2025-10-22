const mysql = require('mysql2/promise');

async function createMenusTable() {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    port: 8889,
    user: 'root',
    password: 'root',
    database: 'ajans1_db'
  });

  try {
    console.log('📦 Bağlantı kuruldu...');
    console.log('🔄 Menus tablosu oluşturuluyor...\n');
    
    // Menus tablosu
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS menus (
        id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
        name VARCHAR(100) NOT NULL,
        slug VARCHAR(100) UNIQUE NOT NULL,
        description TEXT,
        is_active BOOLEAN DEFAULT true,
        display_order INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    
    console.log('✅ Menus tablosu oluşturuldu!');
    
    // Menu items tablosu (pages'i menülere bağlamak için)
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS menu_items (
        id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
        menu_id VARCHAR(36) NOT NULL,
        page_id VARCHAR(36),
        label VARCHAR(100) NOT NULL,
        url VARCHAR(255),
        parent_id VARCHAR(36),
        display_order INT DEFAULT 0,
        is_active BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (menu_id) REFERENCES menus(id) ON DELETE CASCADE,
        FOREIGN KEY (page_id) REFERENCES pages(id) ON DELETE CASCADE,
        FOREIGN KEY (parent_id) REFERENCES menu_items(id) ON DELETE CASCADE
      )
    `);
    
    console.log('✅ Menu_items tablosu oluşturuldu!');
    
    // Örnek menüler ekle
    await connection.execute(`
      INSERT INTO menus (id, name, slug, description, is_active, display_order) VALUES
      (UUID(), 'Ana Menü', 'main-menu', 'Site header menüsü', true, 1),
      (UUID(), 'Footer Menü', 'footer-menu', 'Site footer menüsü', true, 2),
      (UUID(), 'Hizmetler Menüsü', 'services-menu', 'Hizmetler sayfası için alt menü', true, 3)
    `);
    
    console.log('✅ Örnek menüler eklendi!');
    console.log('\n📋 Oluşturulan menüler:');
    console.log('  1. Ana Menü (Header için)');
    console.log('  2. Footer Menü');
    console.log('  3. Hizmetler Menüsü\n');
    
  } catch (error) {
    console.error('❌ Hata:', error.message);
    throw error;
  } finally {
    await connection.end();
  }
}

createMenusTable()
  .then(() => {
    console.log('✨ İşlem tamamlandı!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 İşlem başarısız:', error);
    process.exit(1);
  });

