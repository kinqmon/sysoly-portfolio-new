const mysql = require('mysql2/promise');

async function updateSSSWithFAQ() {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    port: 8889,
    user: 'root',
    password: 'root',
    database: 'ajans1_db'
  });

  try {
    console.log('📦 Bağlantı kuruldu...');
    console.log('🔄 SSS sayfası FAQ widget ile güncelleniyor...\n');
    
    const content = JSON.stringify([
      {
        "id": "hero-1",
        "type": "hero",
        "title": "Sıkça Sorulan Sorular",
        "subtitle": "Merak Ettikleriniz",
        "description": "En çok sorulan sorulara hızlı cevaplar bulabilirsiniz."
      },
      {
        "id": "faq-hizmetler",
        "type": "faq",
        "title": "Hizmetlerimiz Hakkında",
        "description": "Sunduğumuz hizmetler ve çalışma süreçlerimiz hakkında",
        "items": [
          {
            "question": "Ne tür hizmetler sunuyorsunuz?",
            "answer": "Web tasarım, mobil uygulama geliştirme, e-ticaret çözümleri, SEO optimizasyonu ve dijital pazarlama hizmetleri sunuyoruz. Her projeyi müşterilerimizin ihtiyaçlarına özel olarak tasarlıyoruz."
          },
          {
            "question": "Proje süresi ne kadar?",
            "answer": "Projenin kapsamına göre değişmekle birlikte, ortalama bir web sitesi projesi 4-8 hafta sürmektedir. Daha karmaşık e-ticaret projeleri 8-12 hafta arasında tamamlanır. Detaylı bir zaman çizelgesi için bizimle iletişime geçebilirsiniz."
          },
          {
            "question": "Hangi teknolojileri kullanıyorsunuz?",
            "answer": "Next.js, React, Node.js, TypeScript gibi modern web teknolojilerini kullanıyoruz. Mobil uygulamalar için React Native, backend için Node.js ve Python tercih ediyoruz. Her proje için en uygun teknoloji yığınını seçiyoruz."
          },
          {
            "question": "Responsive (mobil uyumlu) tasarım yapıyor musunuz?",
            "answer": "Evet, tüm projelerimiz mobil öncelikli tasarım prensibiyle geliştirilir. Oluşturduğumuz web siteleri tüm cihazlarda (telefon, tablet, masaüstü) mükemmel görünür ve çalışır."
          }
        ]
      },
      {
        "id": "faq-fiyatlandirma",
        "type": "faq",
        "title": "Fiyatlandırma ve Ödeme",
        "description": "Fiyat politikamız ve ödeme seçenekleri hakkında bilgiler",
        "items": [
          {
            "question": "Fiyatlar nasıl belirleniyor?",
            "answer": "Her proje özeldir ve ihtiyaçlarınıza göre özel fiyatlandırma yapılır. Proje kapsamı, süre, özellikler ve teknoloji seçimine göre detaylı teklif hazırlıyoruz. Ücretsiz danışmanlık için bizimle iletişime geçebilirsiniz."
          },
          {
            "question": "Ödeme planları var mı?",
            "answer": "Evet, proje bütçesine göre esnek ödeme planları sunuyoruz. Genellikle %40 peşin, %30 geliştirme aşamasında, %30 teslimat sonrasında şeklinde üç taksit planı uyguluyoruz. Özel durumlar için farklı planlar da oluşturabiliriz."
          },
          {
            "question": "Hangi ödeme yöntemlerini kabul ediyorsunuz?",
            "answer": "Banka havalesi/EFT, kredi kartı ve PayPal ile ödeme kabul ediyoruz. Kurumsal müşteriler için fatura ve sözleşme imzalıyoruz."
          },
          {
            "question": "İade politikanız nedir?",
            "answer": "Proje başlamadan önce imzalanan sözleşmeye göre %10 proje iptal ücreti alınır. Proje başladıktan sonra tamamlanan aşamaların ödemesi iade edilemez. Ancak müşteri memnuniyeti bizim için önceliklidir ve her türlü sorunda çözüm üretmeye çalışırız."
          }
        ]
      },
      {
        "id": "faq-destek",
        "type": "faq",
        "title": "Destek ve Bakım",
        "description": "Proje sonrası destek hizmetlerimiz hakkında",
        "items": [
          {
            "question": "Proje tesliminden sonra destek veriyor musunuz?",
            "answer": "Evet, tüm projelerimizde 3 aylık ücretsiz garanti süresi dahilinde destek ve bakım hizmeti sunuyoruz. Bu süre içinde karşılaşılan teknik sorunları ücretsiz olarak çözüyoruz."
          },
          {
            "question": "Acil durumlarda nasıl ulaşabilirim?",
            "answer": "7/24 destek hattımız, e-posta ve WhatsApp yoluyla bize ulaşabilirsiniz. Kritik sorunlarda 2 saat içinde yanıt vermeyi garanti ediyoruz. Premium destek paketimizde 1 saat içinde müdahale garantisi sunuyoruz."
          },
          {
            "question": "Sürekli bakım ve güncelleme hizmeti sunuyor musunuz?",
            "answer": "Evet, aylık bakım paketlerimiz bulunmaktadır. Bu paketler düzenli güncelleme, güvenlik kontrolü, yedekleme, performans optimizasyonu ve içerik güncellemeleri içerir. Detaylı bilgi için bizimle iletişime geçebilirsiniz."
          },
          {
            "question": "Başka bir firmadan aldığım siteyi yönetebilir misiniz?",
            "answer": "Evet, mevcut web sitelerinin bakım, güncelleme ve geliştirme işlerini üstlenebiliriz. Önce sitenizin teknik altyapısını inceleyip size detaylı bir rapor ve teklif sunuyoruz."
          }
        ]
      },
      {
        "id": "faq-genel",
        "type": "faq",
        "title": "Genel Sorular",
        "description": "Diğer merak edilen konular",
        "items": [
          {
            "question": "Hosting ve domain hizmeti veriyor musunuz?",
            "answer": "Evet, güvenilir hosting sağlayıcılarıyla çalışıyoruz ve size en uygun hosting paketini önerebiliriz. Domain kaydı ve yönetimi konusunda da destek sağlıyoruz. İsterseniz kendi hosting'inizi de kullanabilirsiniz."
          },
          {
            "question": "SEO (Arama Motoru Optimizasyonu) yapıyor musunuz?",
            "answer": "Evet, tüm web sitelerimiz SEO dostu olarak kodlanır. Ayrıca detaylı SEO analizi, anahtar kelime araştırması ve içerik optimizasyonu hizmetleri sunuyoruz. Aylık SEO takip ve raporlama paketlerimiz de mevcuttur."
          },
          {
            "question": "Sosyal medya entegrasyonu yapıyor musunuz?",
            "answer": "Evet, web sitenize Facebook, Instagram, Twitter, LinkedIn gibi sosyal medya platformlarını entegre edebiliyoruz. Ayrıca sosyal medya yönetimi ve içerik üretimi hizmetleri de sunuyoruz."
          },
          {
            "question": "Referanslarınızı görebilir miyim?",
            "answer": "Elbette! Web sitemizde tamamladığımız projelerin portföyünü inceleyebilirsiniz. Ayrıca istediğiniz sektörden referanslarımızı ve müşteri yorumlarını size iletebiliriz."
          }
        ]
      }
    ]);

    await connection.execute(
      'UPDATE pages SET content = ?, updated_at = NOW() WHERE slug = ?',
      [content, 'sss']
    );
    
    console.log('✅ SSS sayfası başarıyla güncellendi!');
    console.log('📄 4 kategori, toplam 16 soru-cevap eklendi');
    
  } catch (error) {
    console.error('❌ Hata:', error.message);
    throw error;
  } finally {
    await connection.end();
  }
}

updateSSSWithFAQ()
  .then(() => {
    console.log('\n✨ İşlem tamamlandı!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 İşlem başarısız:', error);
    process.exit(1);
  });

