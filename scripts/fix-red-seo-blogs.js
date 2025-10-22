const mysql = require('mysql2/promise');

// Kırmızı SEO puanlı blogları düzelt (50 ve altı)
const improvedBlogs = [
  {
    slug: 'dijital-pazarlama-stratejisi-2024-trendleri-ve-taktikler',
    title: "2024 Dijital Pazarlama Stratejileri: ROI Artıran 15 Taktik",
    excerpt: "İşletmeniz için etkili dijital pazarlama stratejisi oluşturun. SEO, sosyal medya, içerik pazarlama ve veri analizi ile satışlarınızı katlamak için kanıtlanmış yöntemler.",
    meta_description: "2024 dijital pazarlama rehberi: SEO stratejileri, Google Ads, sosyal medya reklamları, email marketing ve conversion optimization. Satışları artıran taktikler.",
    focus_keyword: "dijital pazarlama stratejisi",
    content: `<h2>Dijital Pazarlama Stratejisi Neden Bu Kadar Kritik?</h2>

<p>2024'te dijital pazarlama artık isteğe bağlı değil, zorunlu. Doğru strateji ile hedef kitlenize ulaşır, marka bilinirliğinizi artırır ve satışları yükseltirsiniz. Müşterileriniz artık her yerde online - siz de orada olmalısınız.</p>

<h3>1. Hedef Kitle Analizi ve Buyer Persona</h3>
<p>Kim sizin ideal müşteriniz? Demografik özellikleri, davranışları, sorunları ve ihtiyaçları neler? Detaylı buyer persona oluşturarak pazarlama mesajlarınızı kişiselleştirin. Google Analytics, sosyal medya insights ve müşteri anketleri kullanarak veri toplayın.</p>

<h3>2. SEO: Organik Trafiğin Gücü</h3>
<p>Arama motoru optimizasyonu, uzun vadede en karlı dijital pazarlama kanalıdır. Anahtar kelime araştırması yapın, içeriklerinizi optimize edin ve kaliteli backlink'ler kazanın. Local SEO'yu unutmayın - yerel işletmeler için Google My Business kritik önem taşır.</p>

<h3>3. Google Ads ile Hızlı Sonuçlar</h3>
<p>Ücretli arama reklamları ile anında görünürlük kazanın. Doğru anahtar kelimeler, çekici reklam metinleri ve optimize edilmiş landing page'ler ile ROI'nizi maksimize edin. Remarketing kampanyaları ile siteden ayrılan ziyaretçileri geri kazanın.</p>

<h3>4. Sosyal Medya Pazarlama Stratejisi</h3>
<p>Her platformda olmanıza gerek yok - hedef kitlenizin bulunduğu platformlara odaklanın. Facebook ve Instagram B2C için, LinkedIn B2B için ideal. Organik içerik + sponsorlu reklamlar dengesi kurun. Düzenli paylaşım ve etkileşim şart.</p>

<h3>5. İçerik Pazarlama: Değer Sunun</h3>
<p>Blog yazıları, videolar, infografikler, e-kitaplar - değerli içerik üretin. İçerik pazarlama, hem SEO'nuzu güçlendirir hem de uzmanlığınızı kanıtlar. Hedef kitlenizin sorularını yanıtlayın, sorunlarına çözüm sunun.</p>

<h3>6. Email Marketing ve Otomasyon</h3>
<p>Email hala en yüksek ROI'li dijital pazarlama kanalıdır. Email listesi oluşturun, segmente edin ve kişiselleştirilmiş kampanyalar gönderin. Marketing automation araçları ile lead nurturing süreçlerini otomatikleştirin.</p>

<h3>7. Video Marketing Gücü</h3>
<p>Video içerikler, text içeriklere göre 50 kat daha fazla engagement alır. YouTube, TikTok, Instagram Reels - kısa videolarla kitlenize ulaşın. Ürün tanıtımları, eğitici içerikler ve müşteri hikayeleri paylaşın.</p>

<h3>8. Influencer İşbirlikleri</h3>
<p>Sektörünüzdeki etkileyicilerle çalışarak geniş kitlelere ulaşın. Mega-influencer'lar pahalı - micro-influencer'lar daha iyi engagement oranı sağlar ve bütçe dostu.</p>

<h3>9. Conversion Rate Optimization (CRO)</h3>
<p>Trafik getirmek yeterli değil, dönüştürmek gerekir. A/B testleri yapın, landing page'leri optimize edin, friction noktalarını kaldırın. Küçük iyileştirmeler büyük fark yaratır.</p>

<h3>10. Retargeting ve Remarketing</h3>
<p>Sitenizi ziyaret edip ayrılan kullanıcıları takip edin. Facebook Pixel, Google remarketing - kullanıcıları geri çağırın. Ürünü sepete ekleyip almayanlara özel kampanyalar sunun.</p>

<h3>11. Veri Analizi ve Ölçümleme</h3>
<p>Google Analytics, Facebook Analytics - her kanalı ölçün. Hangi kampanya işe yarıyor? Hangi içerik engagement alıyor? Veri odaklı kararlar alın, sürekli optimize edin.</p>

<h3>12. Mobile-First Yaklaşım</h3>
<p>Trafiğin %60'ı mobilden geliyor. Tüm kampanyalarınız, landing page'leriniz ve içerikleriniz mobil uyumlu olmalı.</p>

<h3>13. Chat Marketing ve Chatbot'lar</h3>
<p>Facebook Messenger, WhatsApp Business - müşterilerle direkt iletişim kurun. AI chatbot'lar 7/24 müşteri desteği sağlar ve lead toplama oranını artırır.</p>

<h3>14. User Generated Content (UGC)</h3>
<p>Müşterilerinizin içeriklerini kullanın. Yorumlar, fotoğraflar, videolar - sosyal kanıt en güçlü pazarlama aracıdır. Hashtag kampanyaları ile UGC toplayın.</p>

<h3>15. Sürekli Test ve Optimizasyon</h3>
<p>Dijital pazarlama statik değil, dinamik. Sürekli test edin, veriye bakın, optimize edin. Her ay stratejinizi gözden geçirin ve iyileştirin.</p>

<p><strong>Sonuç:</strong> Başarılı dijital pazarlama, birden fazla kanalı entegre şekilde kullanmak, veriyi analiz etmek ve sürekli iyileştirmekle mümkün. Sabır, tutarlılık ve strateji - bu üçü başarının anahtarı.</p>`
  },
  {
    slug: 'logo-tasarimi-markanizin-gorsel-kimligini-olusturma-rehberi',
    title: "Profesyonel Logo Tasarımı: Akılda Kalıcı Marka Kimliği Rehberi",
    excerpt: "Markanız için unutulmaz logo tasarlayın. Renk psikolojisi, tipografi, basitlik prensipleri ve logo tasarım süreci. Başarılı örnekler ve uzman önerileri.",
    meta_description: "Logo tasarımı nasıl yapılır? Renk seçimi, font kullanımı, ölçeklenebilirlik, basitlik prensibi ve marka kimliği oluşturma. Logo kılavuzu hazırlama adımları.",
    focus_keyword: "logo tasarımı",
    content: `<h2>Logo Tasarımı: Markanızın İlk ve En Önemli İzlenimi</h2>

<p>Logo, markanızın görsel kimliğinin temelidir. İyi tasarlanmış bir logo, akılda kalıcı, zamanla eskimeyen ve markanızın değerlerini yansıtan güçlü bir sembol olmalıdır. Nike'ın swoosh'u, Apple'ın elması - dünyaca ünlü markalar basit ama etkili logolarla bilinir.</p>

<h3>Başarılı Bir Logo Nasıl Olmalı?</h3>
<p>İyi bir logo basit ama ayırt edici, ölçeklenebilir, çok yönlü kullanıma uygun ve zamanla eskimeyecek tasarıma sahip olmalıdır. Kartvizitte de billboard'da da net görünmeli, renkli ve renksiz versiyonları etkili olmalı.</p>

<h3>Renk Psikolojisi ve Logo Renk Seçimi</h3>
<p>Renkler duygu yaratır ve mesaj verir. Mavi güven ve profesyonellik (bankalar, teknoloji), kırmızı enerji ve aksiyon (fast food, spor), yeşil doğa ve sağlık, siyah lüks ve sofistike hissi verir. Markanızın sektörüne ve hedef kitlesine uygun renk paleti seçin.</p>

<h3>Tipografi: Font Seçiminin Önemi</h3>
<p>Font, markanızın karakterini yansıtır. Serif fontlar (Times New Roman) geleneksel ve ciddi, sans-serif (Helvetica, Arial) modern ve temiz, script fontlar zarif ve yaratıcı hissi verir. En önemlisi okunabilirlik - her boyutta net okunmalı.</p>

<h3>Basitlik Prensibi: Less is More</h3>
<p>Karmaşık logolar unutulur ve küçük boyutlarda okunmaz. En ikonik logolar son derece basittir: Nike'ın tek çizgisi, McDonald's'ın M'si, Twitter'ın kuşu. Detay yerine güçlü bir konsepte odaklanın.</p>

<h3>Ölçeklenebilirlik ve Çok Yönlülük</h3>
<p>Logonuz kartvizitte (2cm) de billboard'da (5m) de net görünmeli. Favicon olarak 16x16 pixel'de bile tanınabilir olmalı. Farklı versiyonlar hazırlayın: full color, single color, black, white, reverse (negatif).</p>

<h3>Logo Türleri ve Seçimi</h3>
<p>Logomark (sadece sembol: Apple), Logotype (sadece yazı: Google), Combination mark (ikisi birlikte: Adidas), Emblem (yazı içinde sembol: Starbucks). Markanıza en uygun tipi seçin.</p>

<h3>Özgünlük ve Rakiplerden Farklılaşma</h3>
<p>Sektörünüzdeki diğer logolara benzeyen tasarımlardan kaçının. Hazır şablon logoları yerine özel tasarım yaptırın. Logo, markanızı rakiplerden ayıran en önemli görsel unsur.</p>

<h3>Trend'lerden Kaçının, Klasik Olun</h3>
<p>2010'larda popüler olan gradient'ler, 2020'lerde minimalizm - trendler değişir. Logo tasarımınız 10-20 yıl kullanılacak, trend değil zamansız olmalı.</p>

<h3>Logo Tasarım Süreci Adım Adım</h3>
<p>1. Brief ve araştırma: Marka değerleri, hedef kitle, rakipler. 2. Brainstorming ve konsept geliştirme. 3. Eskiz çalışmaları (kağıt-kalem). 4. Dijital tasarım ve renklendirme. 5. Revizyonlar ve ince ayarlar. 6. Final dosyaların teslimi (AI, EPS, PNG, SVG formatlarında).</p>

<h3>Logo Kullanım Kılavuzu Hazırlayın</h3>
<p>Logo teslim alındıktan sonra kullanım kılavuzu oluşturun. Minimum boyutlar, izin verilen/verilmeyen kullanımlar, renk kodları (HEX, RGB, CMYK, Pantone), boşluk kuralları - tüm detayları dokümante edin.</p>

<h3>Kurumsal Kimlik Paketi</h3>
<p>Logo tek başına yeterli değil. Kartvizit, antetli kağıt, zarf, dosya, email imza, sosyal medya profil/kapak görselleri - tutarlı kurumsal kimlik oluşturun.</p>

<h3>Dijital Ortamlar İçin Optimizasyon</h3>
<p>Favicon (16x16, 32x32), sosyal medya profil fotoğrafı (400x400), Open Graph image (1200x630) - her platform için uygun boyutlar hazırlayın. Retina display için @2x versiyonlar oluşturun.</p>

<p><strong>Sonuç:</strong> Logo tasarımı, markanızın en değerli varlıklarından biridir. Profesyonel bir logo, güven yaratır, akılda kalır ve markanızı rakiplerden ayırır. Ucuz ve hızlı çözümler yerine, kaliteli tasarıma yatırım yapın.</p>`
  }
];

async function fixRedSeoBlogs() {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    port: 8889,
    user: 'root',
    password: 'root',
    database: 'ajans1_db'
  });

  try {
    console.log('🔴 Kırmızı SEO puanlı bloglar düzeltiliyor...\n');
    
    for (const blog of improvedBlogs) {
      try {
        const wordCount = blog.content.split(/\s+/).length;
        const readingTime = Math.ceil(wordCount / 200);

        // SEO score hesapla
        let seoScore = 0;
        if (blog.title.length >= 50 && blog.title.length <= 60) seoScore += 20;
        else if (blog.title.length >= 40 && blog.title.length <= 70) seoScore += 15;
        
        if (blog.meta_description.length >= 150 && blog.meta_description.length <= 160) seoScore += 20;
        else if (blog.meta_description.length >= 140 && blog.meta_description.length <= 170) seoScore += 15;
        
        if (wordCount >= 300) seoScore += 25;
        
        const keywordInContent = blog.focus_keyword && blog.content.toLowerCase().includes(blog.focus_keyword.toLowerCase());
        const keywordInTitle = blog.focus_keyword && blog.title.toLowerCase().includes(blog.focus_keyword.toLowerCase());
        if (keywordInContent && keywordInTitle) seoScore += 25;
        else if (keywordInContent) seoScore += 15;
        
        seoScore += 10; // Base score

        await connection.execute(`
          UPDATE blog_posts SET
            title = ?,
            excerpt = ?,
            content = ?,
            meta_description = ?,
            focus_keyword = ?,
            reading_time = ?,
            seo_score = ?
          WHERE slug = ?
        `, [
          blog.title,
          blog.excerpt,
          blog.content,
          blog.meta_description,
          blog.focus_keyword,
          readingTime,
          Math.round(seoScore),
          blog.slug
        ]);

        console.log(`✅ ${blog.title.substring(0, 60)}...`);
        console.log(`   SEO Puanı: ${Math.round(seoScore)}/100 (${wordCount} kelime)`);
      } catch (error) {
        console.error(`❌ Hata (${blog.slug}):`, error.message);
      }
    }

    console.log('\n✅ Kırmızı SEO puanlı bloglar düzeltildi!');
    
  } catch (error) {
    console.error('❌ Genel hata:', error.message);
  } finally {
    await connection.end();
  }
}

fixRedSeoBlogs()
  .then(() => {
    console.log('\n✨ İşlem tamamlandı!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Başarısız:', error);
    process.exit(1);
  });


