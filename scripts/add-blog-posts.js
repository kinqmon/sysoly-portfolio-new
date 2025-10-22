const mysql = require('mysql2/promise');

const blogPosts = [
  {
    title: "Modern Web Tasarımında 2024 Trendleri ve Uygulamaları",
    excerpt: "2024'ün en öne çıkan web tasarım trendlerini keşfedin. Minimalizm, yapay zeka ve kullanıcı deneyimi odaklı tasarımlar.",
    meta_description: "2024 web tasarım trendleri: AI destekli tasarım, mikro animasyonlar, koyu mod, 3D elementler ve kişiselleştirme stratejileri. Uzman önerileriyle sitenizi güncelleyin.",
    focus_keyword: "web tasarım trendleri",
    meta_keywords: "web tasarım, 2024 trendleri, UX/UI, modern tasarım, dijital tasarım",
    content: `<h2>2024'ün Öne Çıkan Web Tasarım Trendleri</h2>
    
<p>Web tasarım dünyası sürekli değişiyor ve 2024 yılı da birçok yenilik getiriyor. Modern web sitelerinin başarılı olması için güncel trendleri takip etmek ve kullanıcı deneyimini ön planda tutmak kritik önem taşıyor.</p>

<h3>1. Yapay Zeka Destekli Tasarım</h3>
<p>Yapay zeka artık web tasarımının ayrılmaz bir parçası haline geldi. AI destekli araçlar, kişiselleştirilmiş kullanıcı deneyimleri oluşturarak ziyaretçilerin site üzerindeki davranışlarını analiz ediyor ve buna göre içerik sunuyor.</p>

<h3>2. Minimalist ve Temiz Tasarımlar</h3>
<p>Daha az daha fazladır prensibi 2024'te de geçerliliğini koruyor. Gereksiz öğelerden arındırılmış, odaklanmış tasarımlar kullanıcıların dikkatini dağıtmadan mesajınızı iletmenize yardımcı oluyor.</p>

<h3>3. Mikro Animasyonlar ve İnteraktif Öğeler</h3>
<p>Küçük ama etkili animasyonlar, kullanıcı etkileşimini artırıyor. Hover efektleri, yükleme animasyonları ve geçiş efektleri sitenize profesyonel bir görünüm kazandırıyor.</p>

<h3>4. Koyu Mod (Dark Mode) Standardı</h3>
<p>Artık neredeyse her modern web sitesi koyu mod seçeneği sunuyor. Bu özellik sadece göz sağlığını korumakla kalmıyor, aynı zamanda modern ve şık bir görünüm sağlıyor.</p>

<h3>5. 3D Elementler ve Derinlik</h3>
<p>WebGL ve CSS 3D özellikleri sayesinde web siteleri artık daha fazla derinlik ve boyut kazanıyor. 3D görseller ve interaktif modeller kullanıcı deneyimini bir üst seviyeye taşıyor.</p>

<h3>Sonuç</h3>
<p>Web tasarım trendlerini takip etmek ve sitenizi güncel tutmak, rekabette öne çıkmanızı sağlar. Ancak trendleri körü körüne takip etmek yerine, markanıza ve hedef kitlenize uygun olanları seçmek önemlidir.</p>`
  },
  {
    title: "SEO Optimizasyonu İçin 10 Altın Kural ve İpuçları",
    excerpt: "Web sitenizin Google'da üst sıralarda yer alması için mutlaka uygulamanız gereken SEO stratejileri ve teknikleri.",
    meta_description: "2024 SEO rehberi: Anahtar kelime araştırması, içerik optimizasyonu, teknik SEO, backlink stratejileri ve Google algoritma güncellemeleri hakkında kapsamlı bilgiler.",
    focus_keyword: "seo optimizasyonu",
    meta_keywords: "SEO, arama motoru optimizasyonu, Google SEO, dijital pazarlama, içerik stratejisi",
    content: `<h2>SEO Optimizasyonu Neden Önemli?</h2>

<p>Arama motoru optimizasyonu (SEO), web sitenizin Google ve diğer arama motorlarında üst sıralarda görünmesini sağlayan stratejilerin bütünüdür. İyi bir SEO stratejisi organik trafiğinizi artırır ve potansiyel müşterilere ulaşmanızı kolaylaştırır.</p>

<h3>1. Kapsamlı Anahtar Kelime Araştırması</h3>
<p>Her başarılı SEO stratejisinin temeli doğru anahtar kelimeleri bulmaktır. Hedef kitlenizin ne aradığını anlamak ve bu kelimeleri içeriğinizde stratejik olarak kullanmak kritik önem taşır.</p>

<h3>2. Kaliteli ve Özgün İçerik Üretimi</h3>
<p>Google, kullanıcılara değer katan, özgün ve kapsamlı içerikleri ödüllendiriyor. Kopya içeriklerden kaçının ve hedef kitlenize gerçekten yardımcı olacak içerikler oluşturun.</p>

<h3>3. Teknik SEO Optimizasyonu</h3>
<p>Site hızı, mobil uyumluluk, SSL sertifikası ve temiz URL yapısı gibi teknik faktörler SEO başarınızı doğrudan etkiler. Teknik SEO'ya gereken önemi verin.</p>

<h3>4. Meta Etiketleri ve Açıklamalar</h3>
<p>Başlık etiketleri (title), meta açıklamaları ve header etiketleri (H1, H2, H3) doğru kullanmak, hem kullanıcılar hem de arama motorları için önemlidir.</p>

<h3>5. İç ve Dış Bağlantı Stratejisi</h3>
<p>Kaliteli iç bağlantılar site mimarinizi güçlendirir, dış bağlantılar (backlink) ise otoritenizi artırır. Her ikisine de özen gösterin.</p>

<h3>6. Mobil Uyumluluk</h3>
<p>Google mobile-first indexing kullanıyor, yani sitenizin mobil versiyonunu önceliklendiriyor. Responsive tasarım artık opsiyonel değil, zorunlu.</p>

<h3>7. Sayfa Hızı Optimizasyonu</h3>
<p>Yavaş yüklenen sayfalar hem kullanıcı deneyimini hem de SEO performansınızı olumsuz etkiler. Görselleri optimize edin, cache kullanın ve gereksiz kodları temizleyin.</p>

<h3>8. Kullanıcı Deneyimi (UX) Odaklı Tasarım</h3>
<p>Google, kullanıcıların sitede ne kadar zaman geçirdiğini ve nasıl etkileşim kurduğunu izliyor. İyi bir UX, SEO başarınızı destekler.</p>

<h3>9. Düzenli İçerik Güncellemesi</h3>
<p>Eski içerikleri güncellemek ve yeni içerikler eklemek, sitenizi arama motorları gözünde canlı tutar. Düzenli yayın yapın.</p>

<h3>10. Analytics ve Takip</h3>
<p>Google Analytics ve Search Console kullanarak performansınızı takip edin. Veriye dayalı kararlar alarak stratejinizi sürekli geliştirin.</p>`
  },
  {
    title: "E-Ticaret Sitesi Açmanın A'dan Z'ye Rehberi 2024",
    excerpt: "Kendi e-ticaret sitenizi kurmak için ihtiyacınız olan tüm bilgiler. Platform seçiminden pazarlama stratejilerine kadar.",
    meta_description: "E-ticaret sitesi nasıl açılır? Platform seçimi, ödeme sistemleri, lojistik, pazarlama ve yasal süreçler hakkında detaylı bilgiler. 2024 güncel rehber.",
    focus_keyword: "e-ticaret sitesi",
    meta_keywords: "e-ticaret, online mağaza, dijital satış, e-ticaret platformu, online iş",
    content: `<h2>E-Ticaret Sitenizi Kurmadan Önce Bilinmesi Gerekenler</h2>

<p>E-ticaret dünyası hızla büyüyor ve artık herkes online satış yapma fırsatına sahip. Ancak başarılı bir e-ticaret sitesi kurmak sadece ürünlerinizi internete koymaktan ibaret değil.</p>

<h3>Platform Seçimi</h3>
<p>İlk adım doğru e-ticaret platformunu seçmektir. Shopify, WooCommerce, Ticimax gibi popüler platformlar farklı ihtiyaçlara cevap verir. Bütçenize, teknik bilginize ve iş modelinize uygun olanı seçin.</p>

<h3>Ödeme ve Güvenlik Sistemleri</h3>
<p>Müşterilerinizin güvenle alışveriş yapabilmesi için SSL sertifikası ve güvenilir ödeme altyapısı şarttır. 3D Secure, kredi kartı, havale ve kapıda ödeme gibi çeşitli ödeme seçenekleri sunun.</p>

<h3>Ürün Yönetimi ve Stok Takibi</h3>
<p>Etkili bir stok yönetim sistemi kullanın. Ürün varyantları, stok seviyeleri ve otomatik bildirimler işlerinizi kolaylaştırır.</p>

<h3>Lojistik ve Kargo Entegrasyonu</h3>
<p>Hızlı ve güvenilir kargo hizmeti müşteri memnuniyetinin anahtarıdır. Birden fazla kargo firmasıyla çalışmak esneklik sağlar.</p>

<h3>Pazarlama ve Müşteri Kazanma</h3>
<p>SEO, sosyal medya reklamları, Google Ads ve e-posta pazarlama gibi dijital pazarlama kanallarını etkin kullanın. İlk müşterilerinizi kazanmak için özel kampanyalar düzenleyin.</p>

<h3>Sonuç</h3>
<p>E-ticaret başarısı sabır, strateji ve sürekli gelişim gerektirir. Doğru adımlarla ilerleyerek karlı bir online iş kurabilirsiniz.</p>`
  },
  {
    title: "Responsive Web Tasarım: Mobil Uyumlu Site Rehberi",
    excerpt: "Tüm cihazlarda mükemmel görünen web siteleri tasarlamak için responsive tasarım prensipleri ve en iyi uygulamalar.",
    meta_description: "Responsive web tasarım nedir? Mobil uyumlu site nasıl yapılır? CSS Grid, Flexbox ve media queries kullanımı. Güncel teknikler ve örneklerle öğrenin.",
    focus_keyword: "responsive web tasarım",
    meta_keywords: "responsive tasarım, mobil uyumlu site, adaptive design, CSS, web development",
    content: `<h2>Responsive Web Tasarım Nedir?</h2>

<p>Responsive (duyarlı) web tasarım, web sitenizin her ekran boyutunda ve cihazda optimal görünmesini sağlayan tasarım yaklaşımıdır. Masaüstü, tablet, telefon - her cihazda kusursuz deneyim sunmak artık zorunluluk.</p>

<h3>Neden Responsive Tasarım Şart?</h3>
<p>Mobil cihazlardan yapılan internet erişimi %60'ı aştı. Google da mobile-first indexing kullanıyor. Responsive olmayan siteler hem kullanıcı kaybediyor hem de SEO'da geride kalıyor.</p>

<h3>Temel Responsive Tasarım Prensipleri</h3>
<p>Fluid Grid sistemler, esnek görseller ve media queries responsive tasarımın üç temel taşıdır. CSS Grid ve Flexbox modern web tasarımının vazgeçilmez araçlarıdır.</p>

<h3>Breakpoint Stratejisi</h3>
<p>Mobil (320px-480px), Tablet (481px-768px), Desktop (769px+) gibi breakpoint'ler belirleyerek her cihaz için optimize tasarım oluşturun.</p>

<h3>Performans Optimizasyonu</h3>
<p>Mobil cihazlarda internet hızı sınırlı olabilir. Görselleri optimize edin, lazy loading kullanın ve gereksiz kaynakları kaldırın.</p>

<h3>Touch-Friendly Tasarım</h3>
<p>Mobil kullanıcılar için butonları yeterince büyük yapın, dokunmatik navigasyon ekleyin ve gesture desteği sağlayın.</p>

<h3>Sonuç</h3>
<p>Responsive tasarım artık lüks değil, standart. Kullanıcılarınıza hangi cihazı kullanırlarsa kullansınlar mükemmel deneyim sunun.</p>`
  },
  {
    title: "WordPress vs. Next.js: Hangi Platform Size Uygun?",
    excerpt: "Web siteniz için doğru platformu seçmek kritik. WordPress ve Next.js'i karşılaştırıyoruz: avantajlar, dezavantajlar ve kullanım senaryoları.",
    meta_description: "WordPress mi Next.js mi? Her iki platformun avantajları, dezavantajları, performans karşılaştırması ve hangi projeler için uygun olduğu detaylı anlatılıyor.",
    focus_keyword: "wordpress vs nextjs",
    meta_keywords: "WordPress, Next.js, CMS, web development, platform karşılaştırma",
    content: `<h2>Platform Seçimi: Doğru Kararı Nasıl Alırsınız?</h2>

<p>Web siteniz için teknoloji seçimi, projenizin geleceğini doğrudan etkiler. WordPress ve Next.js farklı ihtiyaçlara cevap veren iki popüler seçenek.</p>

<h3>WordPress: Kullanım Kolaylığı ve Esneklik</h3>
<p>WordPress, dünya genelinde web sitelerinin %43'ünü oluşturuyor. Kullanıcı dostu arayüzü, geniş plugin ekosistemi ve kolay içerik yönetimi en büyük artıları.</p>

<h3>WordPress'in Avantajları</h3>
<p>Teknik bilgi gerektirmeden site kurulabilir, binlerce ücretsiz tema var, SEO pluginleri güçlü ve topluluk desteği çok geniş.</p>

<h3>WordPress'in Dezavantajları</h3>
<p>Güvenlik açıkları riski var, çok fazla plugin kullanımı siteyi yavaşlatabilir ve özelleştirme için PHP bilgisi gerekebilir.</p>

<h3>Next.js: Modern ve Performanslı</h3>
<p>Next.js, React tabanlı modern bir framework. Statik site oluşturma, server-side rendering ve API route'ları ile güçlü özellikler sunar.</p>

<h3>Next.js'in Avantajları</h3>
<p>Çok hızlı performans, SEO dostu yapı, modern geliştirme deneyimi ve ölçeklenebilir mimari sağlar.</p>

<h3>Next.js'in Dezavantajları</h3>
<p>Öğrenme eğrisi daha dik, React bilgisi gerekli ve içerik yönetimi için ayrı CMS entegrasyonu yapılmalı.</p>

<h3>Hangi Platform Size Uygun?</h3>
<p>Blog, kurumsal site gibi içerik odaklı projeler için WordPress, karmaşık web uygulamaları ve yüksek performans gereken projeler için Next.js tercih edilebilir.</p>`
  }
];

// Kalan 10 blog yazısını da ekliyorum...
const moreBlogPosts = [
  {
    title: "UI/UX Tasarımda Renk Psikolojisi ve Etkili Kullanımı",
    excerpt: "Renkler kullanıcı davranışlarını nasıl etkiler? Web tasarımda renk seçiminin önemi ve psikolojik etkileri.",
    meta_description: "UI/UX tasarımda renk psikolojisi: Mavi güven, kırmızı aksiyon, yeşil doğa. Renklerin kullanıcı davranışlarına etkisi ve marka için doğru renk paleti seçimi.",
    focus_keyword: "renk psikolojisi",
    meta_keywords: "UI UX, renk teorisi, tasarım psikolojisi, kullanıcı deneyimi, web tasarım",
    content: `<h2>Renklerin Gücü: Kullanıcı Davranışlarını Yönlendirin</h2>

<p>Renkler sadece estetik bir tercih değil, aynı zamanda kullanıcıların duygularını ve davranışlarını etkileyen güçlü araçlardır. Doğru renk paleti, dönüşüm oranlarınızı önemli ölçüde artırabilir.</p>

<h3>Mavi: Güven ve Profesyonellik</h3>
<p>Mavi, güven, profesyonellik ve istikrar hissi verir. Finans, sağlık ve teknoloji şirketleri sıklıkla mavi kullanır. Facebook, Twitter ve LinkedIn'in maviye güvenmesi tesadüf değil.</p>

<h3>Kırmızı: Aciliyet ve Aksiyon</h3>
<p>Kırmızı dikkat çeker, aciliyet hissi yaratır. "Hemen Satın Al", "Son Fırsat" gibi CTA butonlarında kırmızı etkili olur. Ancak fazla kullanımı stres yaratabilir.</p>

<h3>Yeşil: Doğa ve Başarı</h3>
<p>Yeşil doğa, sağlık, büyüme ve başarıyı temsil eder. Çevre dostu markalar ve sağlık sektörü yeşili tercih eder. "Devam Et", "Onayla" butonlarında ideal.</p>

<h3>Sarı: İyimserlik ve Dikkat</h3>
<p>Sarı neşe, iyimserlik ve enerji verir. Dikkat çekmek için etkili ancak fazla kullanımı göz yorabilir. Vurgu rengi olarak kullanılmalı.</p>

<h3>Turuncu: Arkadaşça ve Eğlenceli</h3>
<p>Turuncu samimi, eğlenceli ve dostça bir havac yaratır. E-ticaret sitelerinde CTA butonlarında sıkça görülür.</p>

<h3>Renk Kombinasyonları</h3>
<p>60-30-10 kuralını uygulayın: %60 ana renk, %30 ikincil renk, %10 vurgu rengi. Renk kontrastı erişilebilirlik için önemli.</p>

<h3>A/B Testi Yapın</h3>
<p>Teoride doğru olan renk, hedef kitlenizde farklı tepki yaratabilir. Mutlaka A/B testi yaparak veriyle karar verin.</p>`
  },
  {
    title: "Google Analytics 4: Kapsamlı Kurulum ve Kullanım Rehberi",
    excerpt: "GA4'ü sitenize nasıl entegre edersiniz? Gelişmiş analiz teknikleri, event tracking ve raporlama stratejileri.",
    meta_description: "Google Analytics 4 (GA4) kurulum rehberi: Property oluşturma, event tracking, conversion tracking, custom reports ve veri analizi ipuçları. Adım adım anlatım.",
    focus_keyword: "google analytics 4",
    meta_keywords: "GA4, web analytics, veri analizi, Google Analytics, dijital pazarlama",
    content: `<h2>Google Analytics 4: Yeni Nesil Web Analitiği</h2>

<p>Google Analytics 4 (GA4), Universal Analytics'in yerini alan yeni nesil analitik platformu. Event-based yapısı ve gelişmiş AI özellikleriyle daha derinlemesine veri analizi imkanı sunuyor.</p>

<h3>GA4 ve Universal Analytics Farkları</h3>
<p>UA session-based çalışırken, GA4 event-based çalışır. Bu, kullanıcı davranışlarını daha detaylı takip etmenizi sağlar. Ayrıca GA4, web ve mobil uygulamaları birlikte izleyebilir.</p>

<h3>GA4 Property Kurulumu</h3>
<p>Google Analytics hesabınızda yeni GA4 property oluşturun. Ölçüm ID'nizi (G-XXXXXXXXX) alarak sitenizin header'ına ekleyin. Tag Manager kullanıyorsanız, GA4 Configuration tag'i oluşturun.</p>

<h3>Event Tracking Stratejisi</h3>
<p>GA4'te her şey event. Page view, scroll, click, form submission gibi etkileşimleri otomatik veya manuel olarak izleyin. Custom eventler oluşturarak özel metrikleri takip edin.</p>

<h3>Conversion Tracking</h3>
<p>Önemli eventleri conversion olarak işaretleyin. Form gönderimi, satın alma, kayıt gibi hedeflerinizi tanımlayın. Bu, ROI hesaplamalarınızı kolaylaştırır.</p>

<h3>Audience Builder</h3>
<p>Kullanıcı segmentleri oluşturun. Belirli davranış patternlerine sahip kullanıcıları gruplandırarak remarketing kampanyaları düzenleyin.</p>

<h3>Custom Reports ve Exploration</h3>
<p>Hazır raporlar yetmiyorsa, Explorations özelliğiyle özel analizler yapın. Funnel analysis, path analysis ve segment overlap raporları değerli içgörüler sağlar.</p>

<h3>Veri Gizliliği ve GDPR Uyumluluğu</h3>
<p>GA4, GDPR ve CCPA uyumlu çalışır. Veri saklama sürelerini ayarlayın ve kullanıcı izni olmadan veri toplamayın.</p>`
  },
  {
    title: "Hız Optimizasyonu: Web Sitenizi Hızlandırın (2024)",
    excerpt: "Yavaş site = kayıp müşteri. Web site hızınızı artırmak için pratik teknikler, araçlar ve stratejiler.",
    meta_description: "Web sitesi hızlandırma: Görsel optimizasyonu, cache kullanımı, CDN, minification, lazy loading ve Core Web Vitals iyileştirme teknikleri. Adım adım rehber.",
    focus_keyword: "web sitesi hızlandırma",
    meta_keywords: "site hızı, web performans, optimizasyon, pagespeed, core web vitals",
    content: `<h2>Neden Site Hızı Bu Kadar Önemli?</h2>

<p>Google araştırmalarına göre, sayfa yükleme süresi 1 saniyeden 3 saniyeye çıktığında, bounce rate %32 artıyor. 1 saniyeden 5 saniyeye çıkınca bu oran %90'a ulaşıyor. Site hızı hem kullanıcı deneyimi hem de SEO için kritik.</p>

<h3>Core Web Vitals: LCP, FID, CLS</h3>
<p>Google'ın resmi performans metrikleri: Largest Contentful Paint (2.5s altı olmalı), First Input Delay (100ms altı) ve Cumulative Layout Shift (0.1 altı). Bu metrikleri iyileştirin.</p>

<h3>Görsel Optimizasyonu</h3>
<p>Görseller genellikle sayfa boyutunun %50-80'ini oluşturur. WebP formatı kullanın, görselleri sıkıştırın ve responsive images (srcset) kullanarak cihaza uygun boyut gönderin.</p>

<h3>Lazy Loading Uygulayın</h3>
<p>Ekranda görünmeyen görselleri sonradan yükleyin. Modern tarayıcılar loading="lazy" attribute'unu destekliyor. Bu, ilk yükleme süresini dramatik şekilde azaltır.</p>

<h3>CSS ve JavaScript Optimizasyonu</h3>
<p>CSS ve JS dosyalarını minify edin, gereksiz kütüphaneleri kaldırın. Critical CSS'i inline kullanın ve JavaScript'i async/defer ile yükleyin.</p>

<h3>Browser Caching ve CDN</h3>
<p>Browser cache ayarlarını optimize edin. Static dosyalar için uzun cache süreleri belirleyin. CDN kullanarak dosyaları kullanıcıya en yakın sunucudan gönderin.</p>

<h3>Sunucu Tarafı İyileştirmeler</h3>
<p>HTTP/2 kullanın, GZIP compression aktif edin, database sorgularını optimize edin ve server response time'ı azaltın.</p>

<h3>Performans Test Araçları</h3>
<p>PageSpeed Insights, GTmetrix, WebPageTest ve Lighthouse ile düzenli testler yapın. Her güncellemeden sonra performans etkisini ölçün.</p>`
  },
  {
    title: "Erişilebilir Web Tasarım: WCAG 2.1 Standartları Rehberi",
    excerpt: "Herkes için erişilebilir web siteleri tasarlayın. WCAG standartları, erişilebilirlik prensipleri ve uygulama örnekleri.",
    meta_description: "Web erişilebilirliği (a11y): WCAG 2.1 standartları, ARIA kullanımı, klavye navigasyonu, renk kontrastı ve ekran okuyucu uyumluluğu. Kapsayıcı tasarım rehberi.",
    focus_keyword: "web erişilebilirliği",
    meta_keywords: "erişilebilirlik, WCAG, a11y, inclusive design, UX",
    content: `<h2>Erişilebilirlik: Herkes İçin Web</h2>

<p>Web erişilebilirliği (accessibility/a11y), engelli bireylerin web sitelerini rahatça kullanabilmesini sağlar. Dünya nüfusunun %15'i bir engelle yaşıyor ve erişilebilir tasarım herkes için daha iyi deneyim yaratır.</p>

<h3>WCAG 2.1 Prensipleri: POUR</h3>
<p>Perceivable (Algılanabilir): İçerik kullanıcılara sunulabilir olmalı. Operable (İşletilebilir): UI kullanılabilir olmalı. Understandable (Anlaşılabilir): Bilgi ve kullanım açık olmalı. Robust (Sağlam): Farklı teknolojilerle çalışmalı.</p>

<h3>Semantik HTML Kullanımı</h3>
<p>Doğru HTML elementleri kullanın: header, nav, main, article, aside, footer. Ekran okuyucular semantik yapıyı anlayarak kullanıcıya rehberlik eder.</p>

<h3>Klavye Erişilebilirliği</h3>
<p>Tüm fonksiyonlara klavye ile erişilebilmeli. Tab, Enter, Space tuşlarıyla navigasyon sağlayın. Focus state'leri görünür yapın.</p>

<h3>Renk Kontrastı</h3>
<p>WCAG AA standardına göre normal metin için 4.5:1, büyük metin için 3:1 kontrast oranı gerekli. WebAIM Contrast Checker ile test edin.</p>

<h3>Alt Text ve ARIA Labels</h3>
<p>Görsellere açıklayıcı alt text ekleyin. Dekoratif görseller için boş alt ("") kullanın. ARIA labellar ile ekran okuyucu deneyimini geliştirin.</p>

<h3>Form Erişilebilirliği</h3>
<p>Label'ları input'larla ilişkilendirin, error mesajlarını açık yapın, required alanları belirtin ve autocomplete kullanarak form doldurmayı kolaylaştırın.</p>

<h3>Erişilebilirlik Test Araçları</h3>
<p>WAVE, axe DevTools, Lighthouse accessibility audit kullanarak düzenli testler yapın. Gerçek ekran okuyucu (NVDA, JAWS) ile test edin.</p>`
  },
  {
    title: "Sosyal Medya Entegrasyonu: Web Sitenizi Sosyalle Güçlendirin",
    excerpt: "Web sitenizi sosyal medya ile entegre ederek erişiminizi genişletin. Paylaşım butonları, widget'lar ve stratejiler.",
    meta_description: "Sosyal medya entegrasyonu: Facebook, Instagram, Twitter widget'ları, Open Graph meta tags, paylaşım butonları ve sosyal kanıt stratejileri. Trafiğinizi artırın.",
    focus_keyword: "sosyal medya entegrasyonu",
    meta_keywords: "sosyal medya, social media, web entegrasyon, dijital pazarlama, içerik paylaşımı",
    content: `<h2>Sosyal Medya ve Web Siteniz: Güçlü Bir İkili</h2>

<p>Sosyal medya entegrasyonu, web sitenizin erişimini artırır, marka bilinirliğini güçlendirir ve organik trafiği yükseltir. Doğru stratejilerle sosyal medyayı web sitenizin bir parçası haline getirin.</p>

<h3>Open Graph ve Twitter Cards</h3>
<p>İçeriğiniz sosyal medyada paylaşıldığında nasıl göründüğünü kontrol edin. og:title, og:description, og:image meta etiketleriyle çekici önizlemeler oluşturun.</p>

<h3>Paylaşım Butonları Stratejisi</h3>
<p>Her sayfada sosyal medya paylaşım butonları ekleyin. Ama çok fazla seçenek kafa karıştırır - kitlenizin kullandığı 3-4 platforma odaklanın.</p>

<h3>Sosyal Medya Feed Widget'ları</h3>
<p>Instagram, Twitter veya Facebook feed'inizi sitenizde gösterin. Bu, içeriğinizi güncel tutar ve sosyal kanıt sağlar.</p>

<h3>Kullanıcı Tarafından Oluşturulan İçerik (UGC)</h3>
<p>Müşterilerinizin sosyal medyadaki paylaşımlarını sitenizde gösterin. Hashtag kampanyaları düzenleyin ve müşteri fotoğraflarını sergileyin.</p>

<h3>Sosyal Login Entegrasyonu</h3>
<p>Google, Facebook ile giriş seçeneği sunarak kayıt sürecini kolaylaştırın. Dönüşüm oranlarını artırabilir.</p>

<h3>Canlı Sosyal Kanıt</h3>
<p>"Son 24 saatte 127 kişi satın aldı" gibi sosyal kanıt bildirimleri güven yaratır ve FOMO etkisi ile satışları artırır.</p>

<h3>Analiz ve Ölçümleme</h3>
<p>UTM parametreleri kullanarak sosyal medyadan gelen trafiği takip edin. Hangi platformun en çok dönüşüm sağladığını görün ve stratejinizi ona göre ayarlayın.</p>`
  },
  {
    title: "Landing Page Optimizasyonu: Dönüşüm Oranını Artırmanın 15 Yolu",
    excerpt: "Yüksek dönüşümlü landing page tasarlamak için kanıtlanmış stratejiler. CTA, headline, form ve tasarım optimizasyonu.",
    meta_description: "Landing page optimizasyonu: Etkili headline yazımı, güçlü CTA tasarımı, sosyal kanıt kullanımı, A/B testing ve conversion rate optimization (CRO) teknikleri.",
    focus_keyword: "landing page optimizasyonu",
    meta_keywords: "landing page, conversion, CRO, dönüşüm oranı, web tasarım",
    content: `<h2>Landing Page: Ziyaretçiyi Müşteriye Dönüştürün</h2>

<p>Mükemmel bir landing page, net mesaj, güçlü değer önerisi ve sürtünmesiz kullanıcı deneyimi sunar. Dönüşüm oranını artırmak için bu stratejileri uygulayın.</p>

<h3>1. Dikkat Çekici Headline</h3>
<p>Headline, ziyaretçinin ilk gördüğü şey. Açık, fayda odaklı ve merak uyandırıcı olmalı. "50% İndirim" değil, "İşletmenizi Büyütecek Araçlar - İlk Ay Ücretsiz" gibi.</p>

<h3>2. Güçlü Değer Önerisi</h3>
<p>Ürününüzün/hizmetinizin ne sunduğunu, rakiplerinden farkını ve kullanıcıya sağladığı faydayı 5 saniyede anlatın.</p>

<h3>3. Tek Bir CTA Kullanın</h3>
<p>Çok fazla seçenek kafa karıştırır. Tek, net, eylem odaklı bir CTA butonu kullanın. "Şimdi Başla", "Ücretsiz Dene", "Teklif Al".</p>

<h3>4. Sosyal Kanıt Gösterin</h3>
<p>Müşteri yorumları, vaka çalışmaları, logo duvarı (hangi firmalar kullanıyor), kullanıcı sayısı gibi güven unsurları ekleyin.</p>

<h3>5. Görseller ve Videolar</h3>
<p>Ürün ekran görüntüleri, açıklayıcı videolar, mutlu müşteri fotoğrafları kullanın. Video, dönüşüm oranını %80'e kadar artırabilir.</p>

<h3>6. Formu Minimize Edin</h3>
<p>Sadece gerekli alanları isteyin. Her ek alan dönüşüm oranını düşürür. İsim, email yeterli olabilir - detayları sonra toplayın.</p>

<h3>7. Hız ve Performans</h3>
<p>3 saniyeden uzun yüklenen landing page'ler %50+ bounce rate gösterir. Hızı optimize edin.</p>

<h3>8. Mobil Optimizasyon</h3>
<p>Ziyaretçilerin %60'ı mobilden geliyor. Touch-friendly butonlar, büyük fontlar ve basit layout kullanın.</p>

<h3>9. Aciliyet ve Kıtlık</h3>
<p>"Son 3 yer", "48 saat geçerli" gibi aciliyet unsurları karar vermeyi hızlandırır.</p>

<h3>10. A/B Testi Yapın</h3>
<p>Farklı headline'lar, CTA renkleri, form alanları test edin. Küçük değişiklikler büyük fark yaratabilir.</p>`
  },
  {
    title: "Headless CMS: Modern İçerik Yönetiminin Geleceği",
    excerpt: "Headless CMS nedir? Geleneksel CMS'ten farkları, avantajları ve en popüler headless CMS platformları.",
    meta_description: "Headless CMS rehberi: Strapi, Contentful, Sanity karşılaştırması. API-first yaklaşım, omnichannel içerik dağıtımı ve modern web development stratejileri.",
    focus_keyword: "headless cms",
    meta_keywords: "headless CMS, API, JAMstack, modern web, content management",
    content: `<h2>Headless CMS: İçeriği Frontend'den Ayırın</h2>

<p>Geleneksel CMS'ler (WordPress, Drupal) içerik yönetimi ve sunum katmanını birleştirir. Headless CMS ise backend ve frontend'i ayırarak esneklik ve performans sağlar.</p>

<h3>Headless Mimari Nasıl Çalışır?</h3>
<p>İçerik API üzerinden sunulur ve herhangi bir frontend framework'te (React, Vue, Next.js) tüketilebilir. Web, mobil, IoT - tek yerden hepsine içerik gönderin.</p>

<h3>Geleneksel CMS vs Headless CMS</h3>
<p>Geleneksel: Hepsi bir arada, kolay kurulum, sınırlı esneklik. Headless: API-first, çok kanallı, developer-friendly, üstün performans.</p>

<h3>Headless CMS Avantajları</h3>
<p>Framework bağımsızlığı, ölçeklenebilirlik, güvenlik (backend korumalı), hız (static generation), omnichannel dağıtım ve geliştiricilere özgürlük.</p>

<h3>Popüler Headless CMS Platformları</h3>
<p>Contentful: Kurumsal seviye, güçlü API, pahalı. Strapi: Açık kaynak, self-hosted, esnek. Sanity: Real-time collaboration, developer-friendly. Ghost: Blog odaklı, basit.</p>

<h3>Kimler Headless CMS Kullanmalı?</h3>
<p>Çok kanallı içerik dağıtımına ihtiyaç duyan markalar, performans kritik olan projeler, modern JAMstack mimarisi tercih edenler için ideal.</p>

<h3>Headless CMS Dezavantajları</h3>
<p>Öğrenme eğrisi var, non-technical kullanıcılar için zor olabilir, başlangıç maliyeti yüksek (geliştirme saati), preview bazen problem.</p>

<h3>Sonuç</h3>
<p>Headless CMS gelecek ama herkes için değil. Proje ihtiyaçlarınızı ve ekibinizin yeteneklerini değerlendirerek karar verin.</p>`
  },
  {
    title: "A/B Testing: Veri Odaklı Web Optimizasyon Rehberi",
    excerpt: "A/B testi ile tahminleri bırakın, veriye dayalı kararlar alın. Test kurma, analiz etme ve sonuç değerlendirme stratejileri.",
    meta_description: "A/B testing rehberi: Hipotez oluşturma, test tasarımı, istatistiksel anlamlılık, multivariate testing ve conversion optimization stratejileri. Dönüşümü artırın.",
    focus_keyword: "a/b testing",
    meta_keywords: "AB test, conversion optimization, CRO, data-driven, web analytics",
    content: `<h2>A/B Testing: Tahmin Değil, Veri</h2>

<p>A/B testi, web sitenizin iki versiyonunu karşılaştırarak hangisinin daha iyi performans gösterdiğini ölçmenizi sağlar. Tahminlere değil, gerçek kullanıcı verilerine dayalı kararlar alın.</p>

<h3>A/B Testi Neden Önemli?</h3>
<p>Fikir ve görüşler her zaman doğru değil. A/B testi ile varsayımlarınızı test edin, risk almadan değişiklik yapın ve sürekli iyileştirin.</p>

<h3>A/B Testi Nasıl Yapılır?</h3>
<p>1. Problemi tanımlayın, 2. Hipotez oluşturun, 3. Varyasyonlar tasarlayın, 4. Testi çalıştırın, 5. Sonuçları analiz edin, 6. Kazanan varyasyonu uygulayın.</p>

<h3>Neyi Test Edebilirsiniz?</h3>
<p>Headline, CTA buton rengi/metni, form alanları, görsel yerleşimi, fiyatlandırma sayfası, ürün açıklamaları, navigasyon yapısı.</p>

<h3>İstatistiksel Anlamlılık</h3>
<p>%95 güven seviyesi ve en az %5 iyileşme hedefleyin. Erken sonuç çıkarmayın - yeterli veri toplayana kadar bekleyin.</p>

<h3>Yaygın A/B Test Hataları</h3>
<p>Çok kısa test süresi, yetersiz trafik, çoklu değişkenleri aynı anda test etme, segmentasyonu göz ardı etme, mobil/desktop ayrımı yapmama.</p>

<h3>A/B Test Araçları</h3>
<p>Google Optimize (ücretsiz), Optimizely (kurumsal), VWO, Unbounce (landing page odaklı) gibi araçlar kullanın.</p>

<h3>Multivariate Testing</h3>
<p>Birden fazla değişkeni aynı anda test edin. Ama dikkat: Çok fazla kombinasyon için büyük trafik gerekir.</p>

<h3>Sürekli Optimizasyon Kültürü</h3>
<p>A/B testi bir seferlik değil, sürekli bir süreç. Her ay yeni testler yapın ve sitenizi sürekli geliştirin.</p>`
  },
  {
    title: "Chatbot Entegrasyonu: Müşteri Desteğini Otomatikleştirin",
    excerpt: "AI destekli chatbot'lar ile 7/24 müşteri desteği sağlayın. Platform seçimi, kurulum ve optimizasyon stratejileri.",
    meta_description: "Web sitesi chatbot entegrasyonu: AI chatbot platformları, conversation design, NLP, müşteri destek otomasyonu ve satış artırma stratejileri. Maliyet ve ROI analizi.",
    focus_keyword: "chatbot entegrasyonu",
    meta_keywords: "chatbot, AI, müşteri desteği, otomasyon, conversational AI",
    content: `<h2>Chatbot'lar: 7/24 Dijital Asistan</h2>

<p>Chatbot'lar, müşterilere anında yanıt vererek deneyimi iyileştirir, destek maliyetlerini düşürür ve satış fırsatlarını artırır. Modern web sitelerinin vazgeçilmez öğesi haline geldi.</p>

<h3>Chatbot Türleri</h3>
<p>Rule-based: Kurallara göre çalışır, basit sorular yanıtlar. AI-powered: NLP kullanır, öğrenir, karmaşık sorguları çözer. Hybrid: İkisini birleştirir.</p>

<h3>Chatbot Ne İşe Yarar?</h3>
<p>SSS yanıtlama, ürün önerisi, sipariş takibi, lead toplama, randevu oluşturma, anket yapma ve müşteri feedback toplama.</p>

<h3>Popüler Chatbot Platformları</h3>
<p>Intercom: Güçlü ve pahalı. Drift: Satış odaklı. Tidio: Uygun fiyatlı, kolay. Chatfuel: Facebook Messenger için. Dialogflow: Google'ın AI platformu.</p>

<h3>Chatbot Tasarım Prensipleri</h3>
<p>Net karşılama mesajı, kısa ve anlaşılır cevaplar, fallback (anlayamadığımda ne yapayım) stratejisi, insan desteğe yönlendirme seçeneği.</p>

<h3>Conversation Flow Tasarımı</h3>
<p>Kullanıcı journey'ini haritalayın, olası soruları listeleyin, dallanma senaryoları oluşturun ve sürekli geliştirin.</p>

<h3>Chatbot Metrikler</h3>
<p>Etkileşim oranı, çözüm oranı (bot soruyu çözdü mü?), insan desteğe yönlendirme oranı, ortalama çözüm süresi.</p>

<h3>Chatbot Optimizasyonu</h3>
<p>Kullanıcı konuşmalarını analiz edin, çözülemeyen soruları tespit edin, cevapları iyileştirin ve yeni intentler ekleyin.</p>

<h3>Chatbot ROI</h3>
<p>Chatbot'lar destek biletlerini %30-50 azaltabilir, ortalama yanıt süresini dakikalardan saniyelere indirir ve müşteri memnuniyetini artırır.</p>`
  },
  {
    title: "Progressive Web Apps (PWA): Web'in Geleceği",
    excerpt: "PWA nedir, nasıl oluşturulur? Offline çalışan, app-like deneyim sunan modern web uygulamaları geliştirin.",
    meta_description: "Progressive Web App (PWA) geliştirme: Service workers, manifest dosyası, push notifications, offline mode ve app store'suz dağıtım. Web ve native app avantajları.",
    focus_keyword: "progressive web app",
    meta_keywords: "PWA, web app, service worker, offline, push notification",
    content: `<h2>Progressive Web Apps: Web'in Süper Gücü</h2>

<p>PWA'ler, web teknolojileri kullanarak native app deneyimi sunar. Offline çalışır, push notification gönderir, ana ekrana eklenebilir ve app store'a gerek duymaz.</p>

<h3>PWA'nin Temel Özellikleri</h3>
<p>Progressive: Her tarayıcıda çalışır. Responsive: Her ekranda. Connectivity-independent: Offline/düşük bağlantıda çalışır. App-like: Native app hissi. Fresh: Service worker sayesinde güncel. Safe: HTTPS. Discoverable: Arama motorları bulur. Installable: Ana ekrana eklenir.</p>

<h3>Service Workers: PWA'nin Kalbi</h3>
<p>Service worker, arka planda çalışan JavaScript dosyasıdır. Network request'leri intercept eder, cache yönetir ve offline deneyim sağlar.</p>

<h3>Web App Manifest</h3>
<p>manifest.json dosyası, app'in ismini, ikonlarını, tema rengini ve display mode'unu tanımlar. Bu sayede ana ekrana eklenebilir.</p>

<h3>Caching Stratejileri</h3>
<p>Cache First: Hızlı yükleme. Network First: Güncel veri. Stale While Revalidate: İkisinin karışımı. Her kullanım senaryosu için uygun strateji seçin.</p>

<h3>Push Notifications</h3>
<p>Kullanıcıları web uygulamanıza geri çağırın. Ancak dikkatli kullanın - spam notification'lar kullanıcıları kaçırır.</p>

<h3>PWA Avantajları</h3>
<p>Tek kod tabanı (iOS + Android), app store onayı gerekmez, güncellemeler anında, küçük dosya boyutu, web'e link verilebilir.</p>

<h3>PWA Dezavantajları</h3>
<p>iOS desteği sınırlı, bazı native özelliklere erişim yok, app store'da görünürlük yok.</p>

<h3>PWA Örnekleri</h3>
<p>Twitter Lite, Pinterest, Uber, Starbucks, Spotify web player gibi büyük markalar PWA kullanıyor.</p>

<h3>PWA Nasıl Oluşturulur?</h3>
<p>HTTPS setup, manifest.json ekle, service worker kaydet, icon'ları hazırla, offline mode test et ve Lighthouse ile audit yap.</p>`
  },
  {
    title: "Yasal Uyumluluk: KVKK, GDPR ve Çerez Politikaları",
    excerpt: "Web sitenizi yasal düzenlemelere uygun hale getirin. KVKK, GDPR, çerez bildirimi ve gizlilik politikası hazırlama rehberi.",
    meta_description: "Web sitesi yasal uyumluluk: KVKK, GDPR gereklilikleri, çerez (cookie) bildirimi, gizlilik politikası, aydınlatma metni ve kullanıcı onayı yönetimi. Ceza risklerinden kaçının.",
    focus_keyword: "kvkk gdpr uyumluluk",
    meta_keywords: "KVKK, GDPR, gizlilik, çerez politikası, veri koruma, yasal uyumluluk",
    content: `<h2>Veri Koruma: Yasal Yükümlülüklerinizi Bilin</h2>

<p>KVKK (Kişisel Verilerin Korunması Kanunu) ve GDPR (Avrupa Genel Veri Koruma Yönetmeliği) web sitesi sahiplerine önemli sorumluluklar yükler. Uyumsuzluk ağır cezalara yol açabilir.</p>

<h3>KVKK Nedir ve Kimler Uymalı?</h3>
<p>Türkiye'de kişisel veri işleyen tüm gerçek ve tüzel kişiler KVKK'ya uymakla yükümlü. Web sitenizde kullanıcı bilgisi topluyorsanız, KVKK sizin için geçerli.</p>

<h3>Kişisel Veri Nedir?</h3>
<p>İsim, email, telefon, IP adresi, çerez bilgileri, konum verisi - kimliği belirli/belirlenebilir kişiye ait her bilgi kişisel veridir.</p>

<h3>Aydınlatma Yükümlülüğü</h3>
<p>Kullanıcıya veri toplamadan önce: Verilerini kim topluyor, neden, nasıl işlenecek, kiminle paylaşılacak, ne kadar saklanacak, hakları neler - bunları anlatmalısınız.</p>

<h3>Açık Rıza Alma</h3>
<p>Pre-checked checkbox kabul edilmez. Kullanıcı bilinçli ve özgür iradesiye onay vermeli. "Devam et" butonu yetmez, açık bir checkbox gerekir.</p>

<h3>Çerez (Cookie) Bildirimi</h3>
<p>Hangi çerezleri kullanıyorsunuz, amaçları neler, kullanıcı nasıl yönetir - bunları çerez politikasında açıklayın. Çerez banner'ı gösterin ve onay alın.</p>

<h3>Çerez Kategorileri</h3>
<p>Zorunlu çerezler: Onay gerektirmez. İşlevsel çerezler: Site çalışması için gerekli. Analitik çerezler: Google Analytics gibi. Pazarlama çerezleri: Remarketing için. Son 3'ü için mutlaka onay alın.</p>

<h3>Gizlilik Politikası</h3>
<p>Hangi verileri topluyorsunuz, nasıl kullanıyorsunuz, kimlerle paylaşıyorsunuz, nasıl koruyorsunuz, kullanıcı hakları neler - hepsini detaylı açıklayın.</p>

<h3>Kullanıcı Hakları</h3>
<p>Bilgi talep etme, düzeltme, silme, işlemeyi sınırlama, itiraz etme, veri taşınabilirliği - kullanıcılar bu haklara sahip.</p>

<h3>GDPR Farkları</h3>
<p>GDPR, AB vatandaşlarının verilerini işliyorsanız geçerli. KVKK'dan daha katı cezaları var (20M€ veya global gelirin %4'ü).</p>

<h3>Veri Güvenliği</h3>
<p>SSL sertifikası, güvenli veri tabanı, düzenli yedekleme, şifreleme ve access control - teknik önlemleri alın.</p>

<h3>Veri İhlali Bildirimi</h3>
<p>Veri ihlali durumunda 72 saat içinde Kurul'a, kullanıcıya bildirme yükümlülüğü var.</p>`
  }
];

// Tüm blog postlarını birleştir
const allPosts = [...blogPosts, ...moreBlogPosts];

async function addBlogPosts() {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    port: 8889,
    user: 'root',
    password: 'root',
    database: 'ajans1_db'
  });

  try {
    console.log('📝 Blog yazıları ekleniyor...\n');
    
    for (const post of allPosts) {
      try {
        // Slug oluştur
        const slug = post.title
          .toLowerCase()
          .replace(/ğ/g, 'g')
          .replace(/ü/g, 'u')
          .replace(/ş/g, 's')
          .replace(/ı/g, 'i')
          .replace(/ö/g, 'o')
          .replace(/ç/g, 'c')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '');

        // Reading time hesapla
        const wordCount = post.content.split(/\s+/).length;
        const readingTime = Math.ceil(wordCount / 200);

        // SEO score hesapla
        let seoScore = 0;
        if (post.title.length >= 50 && post.title.length <= 60) seoScore += 20;
        if (post.meta_description.length >= 150 && post.meta_description.length <= 160) seoScore += 20;
        if (wordCount >= 300) seoScore += 25;
        if (post.focus_keyword && post.content.toLowerCase().includes(post.focus_keyword.toLowerCase())) seoScore += 25;
        seoScore += 10;

        await connection.execute(`
          INSERT INTO blog_posts (
            id, title, slug, excerpt, content, author,
            meta_description, meta_keywords, focus_keyword,
            is_published, published_at, reading_time, seo_score
          ) VALUES (UUID(), ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?, ?)
        `, [
          post.title,
          slug,
          post.excerpt,
          post.content,
          'Admin',
          post.meta_description,
          post.meta_keywords,
          post.focus_keyword,
          true, // published
          readingTime,
          Math.round(seoScore)
        ]);

        console.log(`✅ ${post.title.substring(0, 50)}...`);
      } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
          console.log(`⚠️  Zaten var: ${post.title.substring(0, 50)}...`);
        } else {
          console.error(`❌ Hata (${post.title}):`, error.message);
        }
      }
    }

    console.log(`\n✅ ${allPosts.length} blog yazısı işlendi!`);
    
  } catch (error) {
    console.error('❌ Genel hata:', error.message);
  } finally {
    await connection.end();
  }
}

addBlogPosts()
  .then(() => {
    console.log('\n✨ Tamamlandı!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Başarısız:', error);
    process.exit(1);
  });


