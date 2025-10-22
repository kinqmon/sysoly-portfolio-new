const mysql = require('mysql2/promise');

async function addPaketlerimizPage() {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    port: 8889,
    user: 'root',
    password: 'root',
    database: 'ajans1_db'
  });

  try {
    console.log('📦 Bağlantı kuruldu...');
    
    // Önce var mı kontrol et
    const [existing] = await connection.execute(
      'SELECT id FROM pages WHERE slug = ?',
      ['paketlerimiz']
    );

    if (existing.length > 0) {
      console.log('⚠️  "Paketlerimiz" sayfası zaten mevcut!');
    } else {
      console.log('🚀 "Paketlerimiz" sayfası ekleniyor...');
      
      // Basit bir content - çünkü dinamik olarak packages API'den çekilecek
      const content = JSON.stringify([
        {
          "id": "hero-1",
          "type": "hero",
          "title": "Paketlerimiz",
          "subtitle": "Size Özel Çözümler",
          "description": "İhtiyaçlarınıza uygun en iyi çözümü bulmak için paketlerimizi inceleyin"
        }
      ]);

      await connection.execute(
        `INSERT INTO pages (id, title, slug, description, content, meta_title, meta_description, is_active, display_order)
         VALUES (UUID(), ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          'Paketlerimiz',
          'paketlerimiz',
          'Hizmet paketlerimiz ve fiyatlandırma',
          content,
          'Paketlerimiz - Demo Vitrin',
          'Web tasarım ve yazılım paketlerimizi inceleyin. Size en uygun paketi bulun.',
          true,
          2
        ]
      );
      
      console.log('✅ "Paketlerimiz" sayfası başarıyla eklendi!');
    }

    // Şimdi menüye ekleyelim
    console.log('\n🔗 Menüye ekleniyor...');

    // Ana menü ID'sini bul
    const [menus] = await connection.execute(
      'SELECT id FROM menus WHERE name = ? LIMIT 1',
      ['Ana Menü']
    );

    if (menus.length === 0) {
      console.log('⚠️  Ana menü bulunamadı!');
    } else {
      const menuId = menus[0].id;

      // Paketlerimiz menu item'ı var mı kontrol et
      const [existingMenuItem] = await connection.execute(
        'SELECT id FROM menu_items WHERE menu_id = ? AND url = ?',
        [menuId, '/paketlerimiz']
      );

      if (existingMenuItem.length > 0) {
        console.log('⚠️  "Paketlerimiz" menü öğesi zaten mevcut!');
      } else {
        // En yüksek order değerini bul
        const [maxOrder] = await connection.execute(
          'SELECT MAX(display_order) as max_order FROM menu_items WHERE menu_id = ?',
          [menuId]
        );

        const nextOrder = (maxOrder[0]?.max_order || 0) + 1;

        await connection.execute(
          `INSERT INTO menu_items (id, menu_id, label, url, display_order, is_active)
           VALUES (UUID(), ?, ?, ?, ?, ?)`,
          [
            menuId,
            'Paketlerimiz',
            '/paketlerimiz',
            nextOrder,
            true
          ]
        );

        console.log('✅ "Paketlerimiz" menü öğesi başarıyla eklendi!');
      }
    }
    
  } catch (error) {
    console.error('❌ Hata:', error.message);
    throw error;
  } finally {
    await connection.end();
  }
}

addPaketlerimizPage()
  .then(() => {
    console.log('\n✨ İşlem tamamlandı!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 İşlem başarısız:', error);
    process.exit(1);
  });

