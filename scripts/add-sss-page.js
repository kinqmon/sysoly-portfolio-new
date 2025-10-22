const mysql = require('mysql2/promise');

async function addSSSPage() {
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
      ['sss']
    );

    if (existing.length > 0) {
      console.log('⚠️  "SSS" sayfası zaten mevcut.');
      return;
    }

    console.log('🚀 "SSS" sayfası ekleniyor...');
    
    const content = JSON.stringify([
      {
        "id": "hero-1",
        "type": "hero",
        "title": "Sıkça Sorulan Sorular",
        "subtitle": "Merak Ettikleriniz",
        "description": "En çok sorulan sorulara hızlı cevaplar bulabilirsiniz."
      },
      {
        "id": "content-1",
        "type": "content",
        "title": "Hizmetlerimiz Hakkında",
        "content": "**S: Ne tür hizmetler sunuyorsunuz?**\n\nC: Web tasarım, mobil uygulama geliştirme, e-ticaret çözümleri, SEO optimizasyonu ve dijital pazarlama hizmetleri sunuyoruz.\n\n**S: Proje süresi ne kadar?**\n\nC: Projenin kapsamına göre değişmekle birlikte, ortalama bir web sitesi projesi 4-8 hafta sürmektedir."
      },
      {
        "id": "content-2",
        "type": "content",
        "title": "Fiyatlandırma",
        "content": "**S: Fiyatlar nasıl belirleniyor?**\n\nC: Her proje özeldir ve ihtiyaçlarınıza göre özel fiyatlandırma yapılır. Detaylı teklif için bizimle iletişime geçebilirsiniz.\n\n**S: Ödeme planları var mı?**\n\nC: Evet, proje bütçesine göre esnek ödeme planları sunuyoruz."
      },
      {
        "id": "content-3",
        "type": "content",
        "title": "Destek ve Bakım",
        "content": "**S: Proje tesliminden sonra destek veriyor musunuz?**\n\nC: Evet, tüm projelerimizde garanti süresi dahilinde ücretsiz destek ve bakım hizmeti sunuyoruz.\n\n**S: Acil durumlarda nasıl ulaşabilirim?**\n\nC: 7/24 destek hattımız ve e-posta yoluyla bize ulaşabilirsiniz."
      }
    ]);

    await connection.execute(
      `INSERT INTO pages (id, title, slug, description, content, meta_title, meta_description, is_active, display_order)
       VALUES (UUID(), ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        'Sıkça Sorulan Sorular',
        'sss',
        'En çok merak edilen sorular ve cevapları',
        content,
        'SSS - Demo Vitrin',
        'Sıkça sorulan sorular ve cevapları. Hizmetlerimiz, fiyatlandırma ve destek hakkında bilgi edinin.',
        true,
        3
      ]
    );
    
    console.log('✅ "SSS" sayfası başarıyla eklendi!');
    
  } catch (error) {
    console.error('❌ Hata:', error.message);
    throw error;
  } finally {
    await connection.end();
  }
}

addSSSPage()
  .then(() => {
    console.log('\n✨ İşlem tamamlandı!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 İşlem başarısız:', error);
    process.exit(1);
  });

