const mysql = require('mysql2/promise');

// MySQL bağlantı konfigürasyonu
const dbConfig = {
  host: 'localhost',
  port: 8889,
  user: 'root',
  password: 'root',
  database: 'ajans1',
  charset: 'utf8mb4'
};

const servicePages = [
  {
    title: 'E-Ticaret',
    slug: 'e-ticaret',
    content: `
      <div class="service-page">
        <h1>E-Ticaret Çözümleri</h1>
        <p>Modern e-ticaret siteleri ile online satışlarınızı artırın. Güvenli ödeme sistemleri, stok yönetimi ve müşteri takibi ile kapsamlı e-ticaret deneyimi sunuyoruz.</p>
        
        <h2>Özellikler</h2>
        <ul>
          <li>Responsive tasarım</li>
          <li>Güvenli ödeme entegrasyonları</li>
          <li>Stok yönetimi</li>
          <li>Müşteri paneli</li>
          <li>SEO optimizasyonu</li>
          <li>Analitik raporlama</li>
        </ul>
        
        <h2>Teknolojiler</h2>
        <p>Next.js, React, Node.js, MySQL, Stripe, PayPal entegrasyonları</p>
      </div>
    `,
    meta_description: 'Modern e-ticaret siteleri ile online satışlarınızı artırın. Güvenli ödeme sistemleri ve stok yönetimi ile kapsamlı e-ticaret deneyimi.',
    is_active: 1
  },
  {
    title: 'Özel Yazılım',
    slug: 'ozel-yazilim',
    content: `
      <div class="service-page">
        <h1>Özel Yazılım Geliştirme</h1>
        <p>İşletmenizin ihtiyaçlarına özel yazılım çözümleri geliştiriyoruz. Web uygulamaları, masaüstü uygulamaları ve API geliştirme hizmetleri sunuyoruz.</p>
        
        <h2>Hizmetlerimiz</h2>
        <ul>
          <li>Web uygulaması geliştirme</li>
          <li>Masaüstü uygulama geliştirme</li>
          <li>API geliştirme ve entegrasyon</li>
          <li>Veritabanı tasarımı</li>
          <li>Mikroservis mimarisi</li>
          <li>Cloud deployment</li>
        </ul>
        
        <h2>Teknolojiler</h2>
        <p>React, Node.js, Python, Java, C#, PostgreSQL, MongoDB, AWS, Docker</p>
      </div>
    `,
    meta_description: 'İşletmenizin ihtiyaçlarına özel yazılım çözümleri geliştiriyoruz. Web uygulamaları, masaüstü uygulamaları ve API geliştirme hizmetleri.',
    is_active: 1
  },
  {
    title: 'Mobil Uygulama',
    slug: 'mobil-uygulama',
    content: `
      <div class="service-page">
        <h1>Mobil Uygulama Geliştirme</h1>
        <p>iOS ve Android platformları için native ve cross-platform mobil uygulamalar geliştiriyoruz. Kullanıcı dostu arayüzler ve yüksek performans garantisi.</p>
        
        <h2>Uygulama Türleri</h2>
        <ul>
          <li>Native iOS uygulamaları</li>
          <li>Native Android uygulamaları</li>
          <li>Cross-platform uygulamalar</li>
          <li>Hybrid uygulamalar</li>
          <li>Progressive Web Apps (PWA)</li>
          <li>E-ticaret mobil uygulamaları</li>
        </ul>
        
        <h2>Teknolojiler</h2>
        <p>React Native, Flutter, Swift, Kotlin, Xamarin, Ionic</p>
      </div>
    `,
    meta_description: 'iOS ve Android platformları için native ve cross-platform mobil uygulamalar geliştiriyoruz. Kullanıcı dostu arayüzler ve yüksek performans.',
    is_active: 1
  },
  {
    title: 'Dijital Pazarlama',
    slug: 'dijital-pazarlama',
    content: `
      <div class="service-page">
        <h1>Dijital Pazarlama Hizmetleri</h1>
        <p>Online varlığınızı güçlendirin ve hedef kitlenize ulaşın. SEO, sosyal medya yönetimi, Google Ads ve içerik pazarlama ile markanızı büyütün.</p>
        
        <h2>Hizmetlerimiz</h2>
        <ul>
          <li>SEO optimizasyonu</li>
          <li>Google Ads yönetimi</li>
          <li>Sosyal medya pazarlama</li>
          <li>İçerik pazarlama</li>
          <li>E-posta pazarlama</li>
          <li>Analitik ve raporlama</li>
        </ul>
        
        <h2>Hedefler</h2>
        <p>Organik trafik artışı, dönüşüm oranı optimizasyonu, marka bilinirliği ve ROI artışı</p>
      </div>
    `,
    meta_description: 'Online varlığınızı güçlendirin ve hedef kitlenize ulaşın. SEO, sosyal medya yönetimi, Google Ads ve içerik pazarlama hizmetleri.',
    is_active: 1
  },
  {
    title: 'Web Tasarım',
    slug: 'web-tasarim',
    content: `
      <div class="service-page">
        <h1>Web Tasarım Hizmetleri</h1>
        <p>Modern, responsive ve kullanıcı dostu web siteleri tasarlıyoruz. Markanızın kimliğini yansıtan, SEO uyumlu ve hızlı yüklenen web siteleri.</p>
        
        <h2>Tasarım Hizmetleri</h2>
        <ul>
          <li>Kurumsal web siteleri</li>
          <li>E-ticaret siteleri</li>
          <li>Portföy siteleri</li>
          <li>Blog siteleri</li>
          <li>Landing page tasarımı</li>
          <li>UI/UX tasarım</li>
        </ul>
        
        <h2>Özellikler</h2>
        <p>Responsive tasarım, SEO optimizasyonu, hızlı yükleme, güvenlik, mobil uyumluluk</p>
      </div>
    `,
    meta_description: 'Modern, responsive ve kullanıcı dostu web siteleri tasarlıyoruz. Markanızın kimliğini yansıtan, SEO uyumlu web siteleri.',
    is_active: 1
  }
];

async function createServicePages() {
  let connection;
  
  try {
    connection = await mysql.createConnection(dbConfig);
    console.log('✅ MySQL bağlantısı başarılı');

    for (const page of servicePages) {
      // Sayfa var mı kontrol et
      const [existing] = await connection.execute(
        'SELECT id FROM pages WHERE slug = ?',
        [page.slug]
      );

      if (existing.length > 0) {
        console.log(`⚠️  Sayfa zaten mevcut: ${page.title}`);
        continue;
      }

      // Sayfa oluştur
      await connection.execute(
        `INSERT INTO pages (id, title, slug, content, meta_description, is_active, created_at, updated_at) 
         VALUES (UUID(), ?, ?, ?, ?, ?, NOW(), NOW())`,
        [page.title, page.slug, page.content, page.meta_description, page.is_active]
      );

      console.log(`✅ Sayfa oluşturuldu: ${page.title}`);
    }

    console.log('🎉 Tüm hizmet sayfaları başarıyla oluşturuldu!');

  } catch (error) {
    console.error('❌ Hata:', error);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

createServicePages();
