const mysql = require('mysql2/promise');

// Düşük SEO puanlı blogları güncelle ve yeni ajans sektörü blogları ekle
const updatedBlogs = [
  {
    old_slug: 'modern-web-uygulamalari-gelistirme',
    title: "Web Tasarım Ajansı Seçerken Dikkat Edilmesi Gerekenler",
    excerpt: "Profesyonel bir web tasarım ajansı ile çalışmak, dijital başarınızın anahtarıdır. Doğru ajansı seçmek için bilmeniz gereken 10 önemli kriter.",
    meta_description: "Web tasarım ajansı seçimi: Portföy inceleme, referanslar, fiyatlandırma, teknik yeterlilik, iletişim ve proje yönetimi süreçleri. Doğru ajansı bulma rehberi.",
    focus_keyword: "web tasarım ajansı",
    meta_keywords: "web tasarım, ajans seçimi, profesyonel tasarım, dijital ajans",
    content: `<h2>Doğru Web Tasarım Ajansını Seçmek Neden Önemli?</h2>

<p>İşletmenizin dijital yüzü olan web siteniz, müşterilerinizle ilk temas noktanızdır. Profesyonel bir web tasarım ajansı ile çalışmak, markanızı doğru şekilde temsil etmenizi ve rekabette öne çıkmanızı sağlar.</p>

<h3>1. Portföy ve Referansları İnceleyin</h3>
<p>Ajansın daha önce yaptığı projelere bakın. Sizin sektörünüzde deneyimi var mı? Çalıştığı markalar ve başarı hikayeleri neler? Portföy, ajansın yeteneklerini gösterir.</p>

<h3>2. Teknik Yeterlilik ve Teknoloji Bilgisi</h3>
<p>Modern web teknolojilerini (React, Next.js, WordPress) biliyor mu? Responsive tasarım, SEO optimizasyonu, hız optimizasyonu gibi konularda uzman mı? Teknik bilgi kritik önem taşır.</p>

<h3>3. Tasarım ve UX/UI Yeteneği</h3>
<p>Sadece güzel değil, kullanıcı dostu tasarımlar yapıyor mu? Kullanıcı deneyimi (UX) ve arayüz tasarımı (UI) konusunda deneyimli mi? Örnekleri inceleyin.</p>

<h3>4. SEO ve Dijital Pazarlama Desteği</h3>
<p>Web sitesi yapmak yeterli değil, Google'da görünmek gerekir. Ajans SEO hizmeti sunuyor mu? Dijital pazarlama stratejileri konusunda danışmanlık veriyor mu?</p>

<h3>5. İletişim ve Proje Yönetimi</h3>
<p>Düzenli raporlama yapıyor mu? Sorularınızı hızlı yanıtlıyor mu? Proje yönetim araçları kullanıyor mu? İyi iletişim, başarılı projenin temelidir.</p>

<h3>6. Fiyatlandırma ve Bütçe Şeffaflığı</h3>
<p>Net fiyat teklifi veriyor mu? Gizli maliyetler var mı? Farklı paket seçenekleri sunuyor mu? Fiyat-performans dengesi önemli.</p>

<h3>7. Teslim Süreleri ve Garantiler</h3>
<p>Projeyi ne kadar sürede teslim ediyor? Hata düzeltme garantisi var mı? Destek hizmeti sunuyor mu? Bu detaylar sözleşmede net olmalı.</p>

<h3>8. Güncellik ve Trendleri Takip Etme</h3>
<p>Web tasarım trendlerini takip ediyor mu? Yeni teknolojilere açık mı? Modern ve güncel tasarımlar yapıyor mu? Eskimiş siteler değer kaybettirir.</p>

<h3>9. Müşteri Memnuniyeti ve Yorumlar</h3>
<p>Google yorumları, sosyal medya geri bildirimleri nasıl? Eski müşteriler ne diyor? Memnuniyet oranı yüksek mi? Referanslarla konuşun.</p>

<h3>10. Satış Sonrası Destek ve Bakım</h3>
<p>Site teslim edildikten sonra destek veriyor mu? Güncelleme ve bakım hizmeti var mı? Eğitim sağlıyor mu? Uzun vadeli işbirliği önemli.</p>

<h3>Sonuç</h3>
<p>En ucuz teklif her zaman en iyi değildir. Deneyim, kalite, iletişim ve güven faktörlerini değerlendirerek doğru ajansı seçin. İyi bir ajans, yatırım olarak görülmeli.</p>`
  },
  {
    old_slug: 'e-ticaret-sitesi-acmanin-ipuclari',
    title: "Kurumsal Web Sitesi Tasarımında Dikkat Edilmesi Gerekenler",
    excerpt: "Kurumsal kimliğinizi yansıtan, profesyonel ve güvenilir web siteleri oluşturmak için temel prensipler ve önemli noktalar.",
    meta_description: "Kurumsal web sitesi tasarımı: Marka kimliği, profesyonel görünüm, güven unsurları, iletişim kanalları ve içerik stratejisi. Başarılı kurumsal site rehberi.",
    focus_keyword: "kurumsal web sitesi",
    meta_keywords: "kurumsal site, web tasarım, marka kimliği, profesyonel tasarım",
    content: `<h2>Kurumsal Web Sitesi: Dijital Kartvizitiniz</h2>

<p>Kurumsal web siteniz, şirketinizin dijital dünyada ilk izlenimini oluşturur. Profesyonel, güvenilir ve markanızı doğru yansıtan bir site, müşteri kazanımında kritik rol oynar.</p>

<h3>Kurumsal Kimlik ve Marka Tutarlılığı</h3>
<p>Web siteniz, logonuzdan renklerinize, fontlarınızdan görselle kadar tüm marka kimliğinizi yansıtmalı. Kurumsal kimlik kılavuzuna uygun tasarım yapın.</p>

<h3>Profesyonel Tasarım ve Estetik</h3>
<p>Kaliteli görseller, modern tasarım, temiz layout ve dengeli boşluk kullanımı profesyonellik hissi verir. Amatör görünen siteler güven kaybettirir.</p>

<h3>Kurumsal Sayfalar (Hakkımızda, Ekip, Referanslar)</h3>
<p>Hakkımızda sayfası hikayenizi anlatmalı. Ekip sayfası insani yönünüzü göstermeli. Referanslar ve başarı hikayeleri güven inşa eder.</p>

<h3>Güven Unsurları ve İletişim Bilgileri</h3>
<p>SSL sertifikası, telefon numarası, adres, email, harita - tüm iletişim bilgileri açıkça görünmeli. Gizlilik politikası ve kullanım şartları olmalı.</p>

<h3>Net ve Anlaşılır İçerik</h3>
<p>Hizmetlerinizi açık anlatın. Jargon kullanmayın. Fayda odaklı yazın. "Biz ne yapıyoruz" değil, "Size ne sağlıyoruz" deyin.</p>

<h3>İletişim Formları ve CTA'lar</h3>
<p>Kolay ulaşılabilir iletişim formları ekleyin. Her sayfada net çağrı eylemleri (CTA) olsun: "Teklif Alın", "Bize Ulaşın", "Görüşme Talep Edin".</p>

<h3>Blog ve İçerik Pazarlama</h3>
<p>Düzenli blog yazıları SEO'nuzu güçlendirir ve uzmanlığınızı gösterir. Sektörünüzle ilgili değerli içerikler üretin.</p>

<h3>Referans Logoları ve Sosyal Kanıt</h3>
<p>Çalıştığınız markaların logolarını gösterin. Müşteri yorumları ve vaka çalışmaları ekleyin. Rakamlarla başarınızı kanıtlayın.</p>

<h3>Mobil Uyumluluk ve Hız</h3>
<p>B2B müşteriler de mobilden araştırma yapıyor. Responsive tasarım ve hızlı yükleme süresi şart. Google'ın mobil öncelikli indexing'ini unutmayın.</p>

<h3>Çok Dilli Destek</h3>
<p>Uluslararası çalışıyorsanız, İngilizce ve diğer dillerde site versiyonları sunun. Profesyonel çeviri kullanın.</p>

<h3>Güncel ve Canlı Tutun</h3>
<p>Eski tarihli blog yazıları, güncel olmayan bilgiler kötü izlenim yaratır. Düzenli güncellemeler yapın, site canlı tutun.</p>`
  },
  {
    old_slug: 'mobil-uygulama-gelistirme-trendleri',
    title: "Logo Tasarımı: Markanızın Görsel Kimliğini Oluşturma Rehberi",
    excerpt: "Profesyonel logo tasarımı ile markanıza güçlü bir kimlik kazandırın. Logo tasarım prensipleri, süreç ve önemli ipuçları.",
    meta_description: "Logo tasarımı rehberi: Renk seçimi, tipografi, basitlik prensibi, ölçeklenebilirlik ve marka kimliği oluşturma. Unutulmaz logolar için ipuçları.",
    focus_keyword: "logo tasarımı",
    meta_keywords: "logo tasarım, marka kimliği, kurumsal kimlik, grafik tasarım",
    content: `<h2>Logo: Markanızın İlk İzlenimi</h2>

<p>Logo, markanızın görsel kimliğinin temelidir. İyi tasarlanmış bir logo, akılda kalıcı, ölçeklenebilir ve markanızın değerlerini yansıtır. Logo tasarımı sanıldığından çok daha kritiktir.</p>

<h3>İyi Bir Logo Neye Sahip Olmalı?</h3>
<p>Basit ama ayırt edici, zamanla eskimeyen, her boyutta okunabilir, renksiz halde bile etkili ve markanızın karakterini yansıtan bir logo hedefleyin.</p>

<h3>Renk Psikolojisi ve Seçimi</h3>
<p>Renkler duygu yaratır. Mavi güven, kırmızı enerji, yeşil doğa, siyah lüks hissi verir. Markanızın sektörüne ve kişiliğine uygun renkler seçin.</p>

<h3>Tipografi ve Font Seçimi</h3>
<p>Font karakterinizi yansıtır. Serif fontlar geleneksel/ciddi, sans-serif modern/temiz, script zarif/yaratıcı hissi verir. Okunabilirlik her şeyden önemli.</p>

<h3>Basitlik Prensibi</h3>
<p>Karmaşık logolar unutulur ve küçük boyutlarda okunmaz. Nike'ın swoosh'u, Apple'ın elması - en iyi logolar basittir. Detay yerine konsepte odaklanın.</p>

<h3>Ölçeklenebilirlik ve Çok Yönlülük</h3>
<p>Logonuz kartvizitte de billboard'da da net görünmeli. Tek renk, tam renk, negatif versiyonları olmalı. Her ortamda işe yaramalı.</p>

<h3>Özgünlük ve Benzersizlik</h3>
<p>Sektörünüzdeki diğer logolara benzeyen tasarımlardan kaçının. Hazır şablonlar yerine özel tasarım yaptırın. Rakiplerden farklılaşın.</p>

<h3>Zamanla Eskimeme</h3>
<p>Trend logoları birkaç yıl sonra modası geçer. Klasik ve zamansız tasarımlar hedefleyin. Logo, uzun vadeli bir yatırımdır.</p>

<h3>Logo Tasarım Süreci</h3>
<p>1. Brief ve araştırma, 2. Konsept geliştirme, 3. Eskiz ve dijital tasarım, 4. Revizyonlar, 5. Son tasarım ve dosya teslimatı (AI, PNG, SVG).</p>

<h3>Logo Kullanım Kılavuzu</h3>
<p>Logo tesliminden sonra kullanım kılavuzu alın. Minimum boyutlar, boşluk kuralları, renk kodları, yanlış kullanımlar - hepsi belgelenmeli.</p>

<h3>Marka Kimliği Paketi</h3>
<p>Logo tek başına yeterli değil. Kartvizit, antetli kağıt, sosyal medya grafikleri, sunum şablonları - tutarlı görsel kimlik oluşturun.</p>

<h3>Dijital Ortamlar İçin Optimizasyon</h3>
<p>Favicon, sosyal medya profil fotoğrafı, email imza - dijital ortamlar için farklı versiyonlar hazırlayın. Retina display için yüksek çözünürlük gerekli.</p>`
  }
];

// Yeni ajans sektörü blogları
const newBlogs = [
  {
    title: "Dijital Pazarlama Stratejisi: 2024 Trendleri ve Taktikler",
    excerpt: "Başarılı bir dijital pazarlama stratejisi nasıl oluşturulur? SEO, sosyal medya, içerik pazarlama ve performans analizi.",
    meta_description: "2024 dijital pazarlama stratejileri: SEO, SEM, sosyal medya reklamları, influencer marketing, email pazarlama ve veri analizi. ROI odaklı taktikler.",
    focus_keyword: "dijital pazarlama stratejisi",
    meta_keywords: "dijital pazarlama, online reklam, SEO, sosyal medya, içerik pazarlama",
    content: `<h2>Dijital Pazarlama: Modern İşletmelerin Gücü</h2>

<p>Dijital pazarlama artık opsiyonel değil, zorunlu. Doğru strateji ile hedef kitlenize ulaşır, marka bilinirliğinizi artırır ve satışları yükseltirsiniz.</p>

<h3>Hedef Kitle Analizi ve Persona Oluşturma</h3>
<p>Kim sizin müşteriniz? Yaş, cinsiyet, ilgi alanları, dijital davranışlar - detaylı buyer persona oluşturun. Stratejinizi bu verilere dayandırın.</p>

<h3>SEO: Organik Görünürlük</h3>
<p>Google'da üst sıralarda olmak ücretsiz trafik demek. Anahtar kelime araştırması, içerik optimizasyonu, teknik SEO ve backlink stratejisi oluşturun.</p>

<h3>Google Ads ve PPC Reklamları</h3>
<p>Hızlı sonuç istiyorsanız, ücretli reklamlar kaçınılmaz. Doğru anahtar kelimeler, çekici reklam metinleri ve landing page optimizasyonu önemli.</p>

<h3>Sosyal Medya Pazarlama</h3>
<p>Facebook, Instagram, LinkedIn - hedef kitlenizin olduğu platformlara yoğunlaşın. Organik içerik + ücretli reklamlar dengesi kurun.</p>

<h3>İçerik Pazarlama</h3>
<p>Değerli içerik üretin: blog yazıları, videolar, infografikler, e-kitaplar. İçerik, hem SEO hem de sosyal medya için yakıt.</p>

<h3>Email Pazarlama</h3>
<p>Email hala en yüksek ROI'li kanal. Segmentasyon, kişiselleştirme ve otomasyon ile etkili kampanyalar yürütün.</p>

<h3>Influencer Marketing</h3>
<p>Sektörünüzdeki etkileyicilerle işbirliği yapın. Micro-influencer'lar genellikle daha iyi engagement sağlar.</p>

<h3>Video Marketing</h3>
<p>Video içerikler, text'ten 50x daha fazla engagement alır. YouTube, TikTok, Instagram Reels - video üretin.</p>

<h3>Marketing Automation</h3>
<p>Manuel işleri otomatikleştirin. Email dizileri, lead scoring, CRM entegrasyonu - otomasyon zaman ve para kazandırır.</p>

<h3>Veri Analizi ve Optimizasyon</h3>
<p>Google Analytics, Facebook Pixel - her kanalı ölçün. A/B test yapın, sürekli optimize edin. Veri odaklı kararlar alın.</p>`
  },
  {
    title: "Marka Kimliği Oluşturma: Baştan Sona Rehber",
    excerpt: "Güçlü bir marka kimliği nasıl yaratılır? Logo, renk paleti, tipografi, ton of voice ve marka kılavuzu oluşturma süreci.",
    meta_description: "Marka kimliği (brand identity) oluşturma: Logo tasarım, kurumsal kimlik, marka kılavuzu, görsel dil ve tutarlı iletişim stratejisi. Profesyonel rehber.",
    focus_keyword: "marka kimliği",
    meta_keywords: "brand identity, kurumsal kimlik, logo, marka kılavuzu, görsel kimlik",
    content: `<h2>Marka Kimliği: Markanızın DNA'sı</h2>

<p>Marka kimliği, sadece logo değil - markanızın görsel, işitsel ve duygusal tüm bileşenleridir. Güçlü marka kimliği, rakiplerden ayrışmanızı sağlar.</p>

<h3>Marka Stratejisi ve Konumlandırma</h3>
<p>Kim sizsiniz? Neye inanıyorsunuz? Müşterinize ne vaat ediyorsunuz? Marka stratejinizi netleştirin. Bu, tasarımın temelini oluşturur.</p>

<h3>Logo Tasarımı ve Varyasyonlar</h3>
<p>Logomark, logotype, combined mark - markanıza uygun logo tipini seçin. Farklı kullanımlar için varyasyonlar (tam renk, tek renk, negatif) oluşturun.</p>

<h3>Renk Paleti ve Psikolojisi</h3>
<p>Birincil renkler (2-3 adet), ikincil renkler ve nötr renkler belirleyin. Her rengin hex, RGB ve CMYK kodlarını dokümante edin.</p>

<h3>Tipografi Sistemi</h3>
<p>Başlıklar için 1 font, body text için 1 font yeterli. Font boyutları, ağırlıkları (weights) ve kullanım kurallarını belirleyin.</p>

<h3>Görsel Dil ve İkonografi</h3>
<p>Fotoğraf stili, illüstrasyon tarzı, ikon seti - tutarlı görsel dil oluşturun. Marka kılavuzunda örneklerle gösterin.</p>

<h3>Tone of Voice (Ses Tonu)</h3>
<p>Markanız nasıl konuşur? Resmi mi, samimi mi? Eğlenceli mi, ciddi mi? Yazılı iletişim kurallarını belirleyin.</p>

<h3>Kurumsal Kimlik Uygulamaları</h3>
<p>Kartvizit, antetli kağıt, zarf, dosya, katalog - tüm basılı materyalleri tasarlayın. Tutarlılık önemli.</p>

<h3>Dijital Kimlik Elementleri</h3>
<p>Web sitesi, sosyal medya templates, email imza, sunum şablonları - dijital dünya için tasarımlar yapın.</p>

<h3>Marka Kılavuzu (Brand Guidelines)</h3>
<p>Tüm kuralları bir dokümanda toplayın. Logo kullanımı, renkler, fontlar, yanlış kullanımlar - herkes bu kılavuzu takip etmeli.</p>

<h3>Marka Tutarlılığı ve Uygulamalar</h3>
<p>Tüm temas noktalarında (website, sosyal medya, paket, mağaza) tutarlı marka deneyimi sunun. Tutarsızlık güven kaybettirir.</p>`
  },
  {
    title: "Web Sitesi Bakımı ve Güncelleme: Neden Önemli?",
    excerpt: "Web sitenizi düzenli güncellemek ve bakım yapmak neden kritik? Güvenlik, performans ve SEO açısından bakım rehberi.",
    meta_description: "Web sitesi bakım hizmetleri: Güvenlik güncellemeleri, yedekleme, performans optimizasyonu, içerik güncellemesi ve teknik destek. Sitenizi güvende tutun.",
    focus_keyword: "web sitesi bakımı",
    meta_keywords: "web bakım, site güncellemesi, hosting, güvenlik, yedekleme",
    content: `<h2>Web Sitesi Bakımı: İhmal Edilen Kritik Süreç</h2>

<p>Web sitesi yapmak bir adım, onu güncel ve güvenli tutmak sürekli bir süreçtir. Düzenli bakım yapılmayan siteler hack'lenir, yavaşlar ve Google'da düşer.</p>

<h3>Güvenlik Güncellemeleri</h3>
<p>WordPress, tema, plugin'ler - hepsi düzenli güncellenmeli. Güncelleme yapmayan siteler hack'lenir. Aylık güvenlik taraması yapın.</p>

<h3>Düzenli Yedekleme (Backup)</h3>
<p>Her gün otomatik yedekleme alın. Sunucu sorunu, hack, yanlış işlem - her şey olabilir. Yedek olmadan site kaybı = iş kaybı.</p>

<h3>Performans İzleme ve Optimizasyon</h3>
<p>Site hızı düzenli kontrol edilmeli. Yeni eklenen içerikler, plugin'ler siteyi yavaşlatabilir. PageSpeed testleri yapın.</p>

<h3>Broken Link Kontrolü</h3>
<p>Kırık linkler SEO'yu olumsuz etkiler ve kullanıcı deneyimini bozar. Aylık broken link taraması yapın ve düzeltin.</p>

<h3>Uptime Monitoring</h3>
<p>Siteniz 7/24 erişilebilir mi? Downtime para kaybı demek. Uptime monitoring servisleri kullanın, sorun olunca anında bildirim alın.</p>

<h3>İçerik Güncellemesi</h3>
<p>Eski tarihli blog yazıları, güncel olmayan ürün fiyatları, çalışmayan kampanyalar - hepsi kötü izlenim yaratır. İçeriği güncel tutun.</p>

<h3>SSL Sertifikası Yenileme</h3>
<p>SSL süresi dolmuş siteler "Güvenli Değil" uyarısı gösterir. Otomatik yenileme ayarlayın veya manuel takip edin.</p>

<h3>Database Optimizasyonu</h3>
<p>WordPress database'i zamanla şişer. Revisions, spam comments, transients - düzenli temizlik yapın. Site hızlanır.</p>

<h3>Spam ve Malware Kontrolü</h3>
<p>Form spam'leri, malware injection - güvenlik taraması yapın. Firewall ve anti-spam çözümleri kullanın.</p>

<h3>Analytics ve Raporlama</h3>
<p>Aylık trafik raporları, hangi sayfalar popüler, nereden ziyaretçi geliyor - verileri düzenli inceleyin ve strateji geliştirin.</p>`
  }
];

async function updateBlogs() {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    port: 8889,
    user: 'root',
    password: 'root',
    database: 'ajans1_db'
  });

  try {
    console.log('🔄 Düşük SEO puanlı bloglar güncelleniyor...\n');
    
    // Mevcut blogları güncelle
    for (const blog of updatedBlogs) {
      try {
        const slug = blog.title
          .toLowerCase()
          .replace(/ğ/g, 'g')
          .replace(/ü/g, 'u')
          .replace(/ş/g, 's')
          .replace(/ı/g, 'i')
          .replace(/ö/g, 'o')
          .replace(/ç/g, 'c')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '');

        const wordCount = blog.content.split(/\s+/).length;
        const readingTime = Math.ceil(wordCount / 200);

        let seoScore = 0;
        if (blog.title.length >= 50 && blog.title.length <= 60) seoScore += 20;
        if (blog.meta_description.length >= 150 && blog.meta_description.length <= 160) seoScore += 20;
        if (wordCount >= 300) seoScore += 25;
        if (blog.focus_keyword && blog.content.toLowerCase().includes(blog.focus_keyword.toLowerCase())) seoScore += 25;
        seoScore += 10;

        await connection.execute(`
          UPDATE blog_posts SET
            title = ?,
            slug = ?,
            excerpt = ?,
            content = ?,
            meta_description = ?,
            meta_keywords = ?,
            focus_keyword = ?,
            reading_time = ?,
            seo_score = ?
          WHERE slug = ?
        `, [
          blog.title,
          slug,
          blog.excerpt,
          blog.content,
          blog.meta_description,
          blog.meta_keywords,
          blog.focus_keyword,
          readingTime,
          Math.round(seoScore),
          blog.old_slug
        ]);

        console.log(`✅ Güncellendi: ${blog.title.substring(0, 50)}... (SEO: ${Math.round(seoScore)}/100)`);
      } catch (error) {
        console.error(`❌ Güncelleme hatası (${blog.title}):`, error.message);
      }
    }

    console.log('\n📝 Yeni ajans sektörü blogları ekleniyor...\n');
    
    // Yeni blogları ekle
    for (const blog of newBlogs) {
      try {
        const slug = blog.title
          .toLowerCase()
          .replace(/ğ/g, 'g')
          .replace(/ü/g, 'u')
          .replace(/ş/g, 's')
          .replace(/ı/g, 'i')
          .replace(/ö/g, 'o')
          .replace(/ç/g, 'c')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '');

        const wordCount = blog.content.split(/\s+/).length;
        const readingTime = Math.ceil(wordCount / 200);

        let seoScore = 0;
        if (blog.title.length >= 50 && blog.title.length <= 60) seoScore += 20;
        if (blog.meta_description.length >= 150 && blog.meta_description.length <= 160) seoScore += 20;
        if (wordCount >= 300) seoScore += 25;
        if (blog.focus_keyword && blog.content.toLowerCase().includes(blog.focus_keyword.toLowerCase())) seoScore += 25;
        seoScore += 10;

        await connection.execute(`
          INSERT INTO blog_posts (
            id, title, slug, excerpt, content, author,
            meta_description, meta_keywords, focus_keyword,
            is_published, published_at, reading_time, seo_score
          ) VALUES (UUID(), ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?, ?)
        `, [
          blog.title,
          slug,
          blog.excerpt,
          blog.content,
          'Admin',
          blog.meta_description,
          blog.meta_keywords,
          blog.focus_keyword,
          true,
          readingTime,
          Math.round(seoScore)
        ]);

        console.log(`✅ Eklendi: ${blog.title.substring(0, 50)}... (SEO: ${Math.round(seoScore)}/100)`);
      } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
          console.log(`⚠️  Zaten var: ${blog.title.substring(0, 50)}...`);
        } else {
          console.error(`❌ Ekleme hatası (${blog.title}):`, error.message);
        }
      }
    }

    console.log('\n✅ İşlem tamamlandı!');
    
  } catch (error) {
    console.error('❌ Genel hata:', error.message);
  } finally {
    await connection.end();
  }
}

updateBlogs()
  .then(() => {
    console.log('\n✨ Blog güncellemesi başarılı!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Başarısız:', error);
    process.exit(1);
  });


