const mysql = require('mysql2/promise');

async function addHakkimizdaPage() {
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
      ['hakkimizda']
    );

    if (existing.length > 0) {
      console.log('⚠️  "Hakkımızda" sayfası zaten mevcut, güncelleniyor...');
      
      const content = JSON.stringify([
        {
          "id": "hero-1",
          "type": "hero",
          "title": "Hakkımızda",
          "subtitle": "Dijital Dünyanın Mimarları",
          "description": "Modern web teknolojileri ve yenilikçi çözümlerle işletmenizin dijital dönüşümünü gerçekleştiriyoruz."
        },
        {
          "id": "content-1",
          "type": "content",
          "title": "Biz Kimiz?",
          "content": "Demo Vitrin olarak, işletmelerin dijital dünyada güçlü bir varlık oluşturmasına yardımcı oluyoruz. Uzman ekibimiz ve yılların deneyimiyle, her ölçekte projeye özel çözümler sunuyoruz."
        },
        {
          "id": "features-1",
          "type": "features",
          "title": "Değerlerimiz",
          "items": [
            {
              "icon": "target",
              "title": "Müşteri Odaklılık",
              "description": "Her projeyi müşteri memnuniyeti odağında yönetiyoruz"
            },
            {
              "icon": "award",
              "title": "Kalite",
              "description": "En yüksek kalite standartlarında çözümler sunuyoruz"
            },
            {
              "icon": "users",
              "title": "Ekip Çalışması",
              "description": "Güçlü ekibimizle her projeye değer katıyoruz"
            },
            {
              "icon": "trending-up",
              "title": "Sürekli Gelişim",
              "description": "Teknolojik gelişmeleri takip ediyor, kendimizi sürekli geliştiriyoruz"
            }
          ]
        },
        {
          "id": "stats-1",
          "type": "stats",
          "title": "Rakamlarla Biz",
          "description": "Yıllardır süregelen başarımızın kanıtı",
          "items": [
            {
              "icon": "users",
              "value": "500+",
              "label": "Mutlu Müşteri"
            },
            {
              "icon": "package",
              "value": "1000+",
              "label": "Tamamlanan Proje"
            },
            {
              "icon": "award",
              "value": "10+",
              "label": "Yıllık Deneyim"
            }
          ]
        },
        {
          "id": "content-2",
          "type": "content",
          "title": "Vizyonumuz",
          "content": "Türkiye'nin önde gelen dijital ajanslarından biri olmak ve müşterilerimize dünya standartlarında hizmet sunmak vizyonumuzun merkezinde yer alıyor."
        }
      ]);

      await connection.execute(
        'UPDATE pages SET content = ?, updated_at = NOW() WHERE slug = ?',
        [content, 'hakkimizda']
      );
      
      console.log('✅ "Hakkımızda" sayfası güncellendi!');
    } else {
      console.log('🚀 "Hakkımızda" sayfası ekleniyor...');
      
      const content = JSON.stringify([
        {
          "id": "hero-1",
          "type": "hero",
          "title": "Hakkımızda",
          "subtitle": "Dijital Dünyanın Mimarları",
          "description": "Modern web teknolojileri ve yenilikçi çözümlerle işletmenizin dijital dönüşümünü gerçekleştiriyoruz."
        },
        {
          "id": "content-1",
          "type": "content",
          "title": "Biz Kimiz?",
          "content": "Demo Vitrin olarak, işletmelerin dijital dünyada güçlü bir varlık oluşturmasına yardımcı oluyoruz. Uzman ekibimiz ve yılların deneyimiyle, her ölçekte projeye özel çözümler sunuyoruz."
        },
        {
          "id": "features-1",
          "type": "features",
          "title": "Değerlerimiz",
          "items": [
            {
              "icon": "target",
              "title": "Müşteri Odaklılık",
              "description": "Her projeyi müşteri memnuniyeti odağında yönetiyoruz"
            },
            {
              "icon": "award",
              "title": "Kalite",
              "description": "En yüksek kalite standartlarında çözümler sunuyoruz"
            },
            {
              "icon": "users",
              "title": "Ekip Çalışması",
              "description": "Güçlü ekibimizle her projeye değer katıyoruz"
            },
            {
              "icon": "trending-up",
              "title": "Sürekli Gelişim",
              "description": "Teknolojik gelişmeleri takip ediyor, kendimizi sürekli geliştiriyoruz"
            }
          ]
        },
        {
          "id": "stats-1",
          "type": "stats",
          "title": "Rakamlarla Biz",
          "description": "Yıllardır süregelen başarımızın kanıtı",
          "items": [
            {
              "icon": "users",
              "value": "500+",
              "label": "Mutlu Müşteri"
            },
            {
              "icon": "package",
              "value": "1000+",
              "label": "Tamamlanan Proje"
            },
            {
              "icon": "award",
              "value": "10+",
              "label": "Yıllık Deneyim"
            }
          ]
        },
        {
          "id": "content-2",
          "type": "content",
          "title": "Vizyonumuz",
          "content": "Türkiye'nin önde gelen dijital ajanslarından biri olmak ve müşterilerimize dünya standartlarında hizmet sunmak vizyonumuzun merkezinde yer alıyor."
        }
      ]);

      await connection.execute(
        `INSERT INTO pages (id, title, slug, description, content, meta_title, meta_description, is_active, display_order)
         VALUES (UUID(), ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          'Hakkımızda',
          'hakkimizda',
          'Biz kimiz, ne yapıyoruz?',
          content,
          'Hakkımızda - Demo Vitrin',
          'Demo Vitrin hakkında bilgi edinin. Değerlerimiz, vizyonumuz ve ekibimiz.',
          true,
          0
        ]
      );
      
      console.log('✅ "Hakkımızda" sayfası başarıyla eklendi!');
    }
    
  } catch (error) {
    console.error('❌ Hata:', error.message);
    throw error;
  } finally {
    await connection.end();
  }
}

addHakkimizdaPage()
  .then(() => {
    console.log('\n✨ İşlem tamamlandı!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 İşlem başarısız:', error);
    process.exit(1);
  });

