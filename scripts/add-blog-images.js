const mysql = require('mysql2/promise');

// Blog cover image'leri - Unsplash placeholder kullanıyoruz
const blogImages = {
  'modern-web-tasariminda-2024-trendleri-ve-uygulamalari': 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1200&h=630&fit=crop',
  'seo-optimizasyonu-icin-10-altin-kural-ve-ipuclari': 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=1200&h=630&fit=crop',
  'e-ticaret-sitesi-acmanin-adan-zye-rehberi-2024': 'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=1200&h=630&fit=crop',
  'responsive-web-tasarim-mobil-uyumlu-site-rehberi': 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=630&fit=crop',
  'wordpress-vs-nextjs-hangi-platform-size-uygun': 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&h=630&fit=crop',
  'ui-ux-tasarimda-renk-psikolojisi-ve-etkili-kullanimi': 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1200&h=630&fit=crop',
  'google-analytics-4-kapsamli-kurulum-ve-kullanim-rehberi': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=630&fit=crop',
  'hiz-optimizasyonu-web-sitenizi-hizlandirin-2024': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=630&fit=crop',
  'erisilebilir-web-tasarim-wcag-21-standartlari-rehberi': 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=1200&h=630&fit=crop',
  'sosyal-medya-entegrasyonu-web-sitenizi-sosyalle-guclendirin': 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&h=630&fit=crop',
  'landing-page-optimizasyonu-donusum-oranini-artirmanin-15-yolu': 'https://images.unsplash.com/photo-1557838923-2985c318be48?w=1200&h=630&fit=crop',
  'headless-cms-modern-icerik-yonetiminin-gelecegi': 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=630&fit=crop',
  'a-b-testing-veri-odakli-web-optimizasyon-rehberi': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=630&fit=crop',
  'chatbot-entegrasyonu-musteri-destegini-otomatiklestirin': 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=1200&h=630&fit=crop',
  'progressive-web-apps-pwa-webin-gelecegi': 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&h=630&fit=crop',
  'yasal-uyumluluk-kvkk-gdpr-ve-cerez-politikalari': 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&h=630&fit=crop',
  'web-tasarim-ajansi-secerken-dikkat-edilmesi-gerekenler': 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=630&fit=crop',
  'kurumsal-web-sitesi-tasariminda-dikkat-edilmesi-gerekenler': 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&h=630&fit=crop',
  'logo-tasarimi-markanizin-gorsel-kimligini-olusturma-rehberi': 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1200&h=630&fit=crop',
  'dijital-pazarlama-stratejisi-2024-trendleri-ve-taktikler': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=630&fit=crop',
  'marka-kimligi-olusturma-bastan-sona-rehber': 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=630&fit=crop',
  'web-sitesi-bakimi-ve-guncelleme-neden-onemli': 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=630&fit=crop'
};

async function addBlogImages() {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    port: 8889,
    user: 'root',
    password: 'root',
    database: 'ajans1_db'
  });

  try {
    console.log('📸 Blog cover image\'leri ekleniyor...\n');
    
    for (const [slug, imageUrl] of Object.entries(blogImages)) {
      try {
        const [result] = await connection.execute(`
          UPDATE blog_posts SET cover_image = ? WHERE slug = ?
        `, [imageUrl, slug]);

        if (result.affectedRows > 0) {
          console.log(`✅ ${slug.substring(0, 50)}...`);
        } else {
          console.log(`⚠️  Bulunamadı: ${slug.substring(0, 50)}...`);
        }
      } catch (error) {
        console.error(`❌ Hata (${slug}):`, error.message);
      }
    }

    console.log('\n✅ Tüm blog cover image\'leri eklendi!');
    
  } catch (error) {
    console.error('❌ Genel hata:', error.message);
  } finally {
    await connection.end();
  }
}

addBlogImages()
  .then(() => {
    console.log('\n✨ İşlem tamamlandı!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Başarısız:', error);
    process.exit(1);
  });


