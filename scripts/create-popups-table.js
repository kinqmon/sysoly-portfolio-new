const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function createPopupsTable() {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    port: 8889,
    user: 'root',
    password: 'root',
    database: 'ajans1_db'
  });

  try {
    console.log('📦 Bağlantı kuruldu...');
    
    // 1. Tabloyu oluştur
    console.log('🚀 Popups tablosu oluşturuluyor...');
    try {
      await connection.execute(`
        CREATE TABLE IF NOT EXISTS popups (
          id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
          title VARCHAR(255) NOT NULL,
          description TEXT,
          image_url VARCHAR(500),
          button_text VARCHAR(100),
          button_link VARCHAR(500),
          is_active BOOLEAN NOT NULL DEFAULT true,
          show_on_homepage BOOLEAN NOT NULL DEFAULT true,
          start_date TIMESTAMP NULL,
          end_date TIMESTAMP NULL,
          display_order INT NOT NULL DEFAULT 0,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
      `);
      console.log('✅ Tablo oluşturuldu');
    } catch (error) {
      if (error.code !== 'ER_TABLE_EXISTS_ERROR') {
        throw error;
      }
      console.log('⚠️  Tablo zaten mevcut');
    }
    
    // 2. Index'leri oluştur
    console.log('🔧 Index\'ler oluşturuluyor...');
    try {
      await connection.execute('CREATE INDEX idx_popups_is_active ON popups(is_active)');
    } catch (error) {
      if (error.code !== 'ER_DUP_KEYNAME') {
        console.warn('⚠️  Index zaten var: idx_popups_is_active');
      }
    }
    
    try {
      await connection.execute('CREATE INDEX idx_popups_display_order ON popups(display_order)');
    } catch (error) {
      if (error.code !== 'ER_DUP_KEYNAME') {
        console.warn('⚠️  Index zaten var: idx_popups_display_order');
      }
    }
    
    try {
      await connection.execute('CREATE INDEX idx_popups_dates ON popups(start_date, end_date)');
    } catch (error) {
      if (error.code !== 'ER_DUP_KEYNAME') {
        console.warn('⚠️  Index zaten var: idx_popups_dates');
      }
    }
    
    // 3. Örnek popup ekle
    console.log('📝 Örnek popup ekleniyor...');
    const [existing] = await connection.execute('SELECT COUNT(*) as count FROM popups');
    
    if (existing[0].count === 0) {
      await connection.execute(`
        INSERT INTO popups (id, title, description, image_url, button_text, button_link, is_active, show_on_homepage, display_order) VALUES
        (UUID(), 'Özel İndirim Kampanyası!', 'Web sitesi projelerinizde %20 indirim fırsatını kaçırmayın. Hemen teklif alın!', NULL, 'Teklif Al', '/teklif-formu', true, true, 1)
      `);
      console.log('✅ Örnek popup eklendi');
    } else {
      console.log('⚠️  Zaten popup mevcut, örnek veri eklenmedi');
    }
    
    // Toplam popup sayısını göster
    const [rows] = await connection.execute('SELECT COUNT(*) as count FROM popups');
    console.log(`📊 Toplam ${rows[0].count} popup var`);
    
  } catch (error) {
    console.error('❌ Hata:', error.message);
    throw error;
  } finally {
    await connection.end();
  }
}

createPopupsTable()
  .then(() => {
    console.log('\n✨ İşlem tamamlandı!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 İşlem başarısız:', error);
    process.exit(1);
  });

