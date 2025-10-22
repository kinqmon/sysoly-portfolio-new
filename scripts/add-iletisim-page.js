const mysql = require('mysql2/promise');

async function addIletisimPage() {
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
      ['iletisim']
    );

    if (existing.length > 0) {
      console.log('⚠️  "İletişim" sayfası zaten mevcut.');
      return;
    }

    console.log('🚀 "İletişim" sayfası ekleniyor...');
    
    const content = JSON.stringify([
      {
        "id": "hero-1",
        "type": "hero",
        "title": "İletişim",
        "subtitle": "Bizimle İletişime Geçin",
        "description": "Projeleriniz için bizimle iletişime geçin, size en uygun çözümü birlikte bulalım."
      },
      {
        "id": "content-1",
        "type": "content",
        "title": "Bize Ulaşın",
        "content": "Aşağıdaki formu doldurarak bizimle iletişime geçebilirsiniz. En kısa sürede size geri dönüş yapacağız."
      },
      {
        "id": "features-1",
        "type": "features",
        "title": "İletişim Bilgileri",
        "items": [
          {
            "icon": "mail",
            "title": "E-posta",
            "description": "info@demovitrin.com"
          },
          {
            "icon": "phone",
            "title": "Telefon",
            "description": "+90 555 123 45 67"
          },
          {
            "icon": "map-pin",
            "title": "Adres",
            "description": "İstanbul, Türkiye"
          },
          {
            "icon": "clock",
            "title": "Çalışma Saatleri",
            "description": "Pzt-Cum: 09:00 - 18:00"
          }
        ]
      },
      {
        "id": "content-2",
        "type": "content",
        "title": "Sosyal Medya",
        "content": "Bizi sosyal medya hesaplarımızdan da takip edebilirsiniz."
      }
    ]);

    await connection.execute(
      `INSERT INTO pages (id, title, slug, description, content, meta_title, meta_description, is_active, display_order)
       VALUES (UUID(), ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        'İletişim',
        'iletisim',
        'Bizimle iletişime geçin',
        content,
        'İletişim - Demo Vitrin',
        'Demo Vitrin ile iletişime geçin. Telefon, e-posta ve iletişim formu.',
        true,
        4
      ]
    );
    
    console.log('✅ "İletişim" sayfası başarıyla eklendi!');
    
  } catch (error) {
    console.error('❌ Hata:', error.message);
    throw error;
  } finally {
    await connection.end();
  }
}

addIletisimPage()
  .then(() => {
    console.log('\n✨ İşlem tamamlandı!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 İşlem başarısız:', error);
    process.exit(1);
  });

