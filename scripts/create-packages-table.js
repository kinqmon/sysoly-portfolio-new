const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function createPackagesTable() {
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
    console.log('🚀 Packages tablosu oluşturuluyor...');
    try {
      await connection.execute(`
        CREATE TABLE IF NOT EXISTS packages (
          id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
          name VARCHAR(255) NOT NULL,
          description TEXT,
          price DECIMAL(10, 2) NOT NULL,
          features JSON NOT NULL DEFAULT (JSON_ARRAY()),
          is_active BOOLEAN NOT NULL DEFAULT true,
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
      await connection.execute('CREATE INDEX idx_packages_is_active ON packages(is_active)');
    } catch (error) {
      if (error.code !== 'ER_DUP_KEYNAME') {
        console.warn('⚠️  Index zaten var: idx_packages_is_active');
      }
    }
    
    try {
      await connection.execute('CREATE INDEX idx_packages_display_order ON packages(display_order)');
    } catch (error) {
      if (error.code !== 'ER_DUP_KEYNAME') {
        console.warn('⚠️  Index zaten var: idx_packages_display_order');
      }
    }
    
    // 3. Örnek verileri ekle
    console.log('📝 Örnek veriler ekleniyor...');
    const [existing] = await connection.execute('SELECT COUNT(*) as count FROM packages');
    
    if (existing[0].count === 0) {
      await connection.execute(`
        INSERT INTO packages (id, name, description, price, features, is_active, display_order) VALUES
        (UUID(), 'Temel Paket', 'Küçük işletmeler için ideal başlangıç paketi', 2500.00, 
         JSON_ARRAY('5 Sayfa Tasarım', 'Responsive Tasarım', 'SEO Optimizasyonu', 'İletişim Formu', '1 Yıl Domain + Hosting'), 
         true, 1),
        (UUID(), 'Profesyonel Paket', 'Orta ölçekli işletmeler için kapsamlı çözüm', 5000.00,
         JSON_ARRAY('10 Sayfa Tasarım', 'Responsive Tasarım', 'Gelişmiş SEO', 'Blog Modülü', 'Admin Paneli', 'E-posta Entegrasyonu', '1 Yıl Domain + Hosting', '3 Ay Ücretsiz Destek'),
         true, 2),
        (UUID(), 'Kurumsal Paket', 'Büyük işletmeler için tam özellikli çözüm', 10000.00,
         JSON_ARRAY('Sınırsız Sayfa', 'Responsive Tasarım', 'Premium SEO', 'E-Ticaret Modülü', 'Blog & Portfolyo', 'Gelişmiş Admin Paneli', 'Özel Entegrasyonlar', 'SSL Sertifikası', '1 Yıl Domain + Hosting', '6 Ay Ücretsiz Destek', 'Performans Optimizasyonu'),
         true, 3)
      `);
      console.log('✅ Örnek veriler eklendi');
    } else {
      console.log('⚠️  Zaten paketler mevcut, örnek veri eklenmedi');
    }
    
    // Toplam paketi göster
    const [rows] = await connection.execute('SELECT COUNT(*) as count FROM packages');
    console.log(`📊 Toplam ${rows[0].count} paket var`);
    
  } catch (error) {
    console.error('❌ Hata:', error.message);
    throw error;
  } finally {
    await connection.end();
  }
}

createPackagesTable()
  .then(() => {
    console.log('\n✨ İşlem tamamlandı!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 İşlem başarısız:', error);
    process.exit(1);
  });

