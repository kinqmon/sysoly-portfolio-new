const mysql = require('mysql2/promise');

async function assignBlogTags() {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    port: 8889,
    user: 'root',
    password: 'root',
    database: 'ajans1_db'
  });

  try {
    console.log('🏷️ Bloglara etiketler atanıyor...\n');

    const [posts] = await connection.execute('SELECT id, title, slug FROM blog_posts');
    const [tags] = await connection.execute('SELECT id, name, slug FROM blog_tags');

    const tagMap = {};
    tags.forEach(tag => {
      tagMap[tag.slug] = tag.id;
    });

    const blogTagMapping = {
      'web-sitesi-bakim-ve-guncelleme-neden-onemli': ['seo', 'security', 'performance'],
      'dijital-pazarlama-stratejisi-2024-trendleri-ve-taktikler': ['seo', 'marketing', 'social-media'],
      'marka-kimligini-guclu-kilar-basarili-sona-rehber': ['design', 'content'],
      'modern-web-tasariminda-2024-trendleri-ve-uygulamalari': ['design', 'ui-ux', 'development'],
      'seo-optimizasyonu-icin-10-altin-kural-ve-ipuclari': ['seo', 'content', 'analytics'],
      'e-ticaret-sitesi-agmanin-adan-zye-rehberi-2024': ['e-commerce', 'seo', 'marketing'],
      'responsive-web-tasarimi-mobil-uyumlu-site-rehberi': ['design', 'mobile', 'ui-ux'],
      'wordpress-vs-nextjs-hangi-platform-size-uygun': ['wordpress', 'development'],
      'ui-ux-tasarimda-renk-psikolojisi-ve-etkili-kullanimi': ['ui-ux', 'design'],
      'google-analytics-4-kapsamli-kurulum-ve-kullanim-rehberi': ['analytics', 'seo', 'marketing'],
      'hiz-optimizasyonu-web-sitenizi-hizlandirin-2024': ['performance', 'seo', 'development'],
      'erisilebilir-web-tasarimi-wcag-21-standartlari-rehberi': ['ui-ux', 'development'],
      'sosyal-medya-entegrasyonu-web-sitenizi-sosyalle-gorusun': ['social-media', 'marketing'],
      'landing-page-optimizasyonu-donusum-oranini-artirmanin-15-yolu': ['marketing', 'ui-ux', 'seo'],
      'headless-cms-modern-icerik-yonetiminin-gelecegi': ['development', 'content'],
      'ab-testing-veri-odakli-web-optimizasyon-rehberi': ['analytics', 'marketing'],
      'chatbot-entegrasyonu-musteri-destegini-otomatikslesttirin': ['development'],
      'progressive-web-apps-pwa-webin-gelecegi': ['development', 'mobile'],
      'yasal-uyumluluk-kvkk-gdpr-ve-cerez-politikalari': ['security'],
      'web-tasarimi-ajansi-secerken-dikkat-edilmesi-gerekenler': ['design', 'ui-ux'],
      'kurumsal-web-sitesi-tasariminda-dikkat-edilmesi-gerekenler': ['design', 'ui-ux'],
      'logo-tasarimi-markanizin-gorsel-kimligini-olusturma-rehberi': ['design', 'content']
    };

    for (const post of posts) {
      const tagSlugs = blogTagMapping[post.slug] || ['content'];
      const tagIds = tagSlugs.map(slug => tagMap[slug]).filter(Boolean);

      if (tagIds.length > 0) {
        // Önce mevcut etiketleri sil
        await connection.execute('DELETE FROM blog_post_tags WHERE blog_post_id = ?', [post.id]);

        // Yeni etiketleri ekle
        const values = tagIds.map(tagId => `('${post.id}', '${tagId}')`).join(',');
        await connection.execute(`INSERT INTO blog_post_tags (blog_post_id, tag_id) VALUES ${values}`);

        console.log(`✅ ${post.title.substring(0, 60)}... - ${tagSlugs.join(', ')}`);
      }
    }

    console.log('\n✨ Tüm bloglara etiketler atandı!');

  } catch (error) {
    console.error('❌ Hata:', error.message);
    throw error;
  } finally {
    await connection.end();
  }
}

assignBlogTags()
  .then(() => process.exit(0))
  .catch(() => process.exit(1));


