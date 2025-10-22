# 🚀 Neon PostgreSQL Kurulum Rehberi

Bu rehber, projenizi Neon PostgreSQL veritabanına geçirmek için gerekli adımları içerir.

## 📋 Gereksinimler

- Neon hesabı (ücretsiz)
- Node.js 20+
- Proje dosyaları

## 🔧 Kurulum Adımları

### 1. Neon Hesabı Oluşturma

1. [neon.tech](https://neon.tech) adresine gidin
2. "Sign Up" ile ücretsiz hesap oluşturun
3. Email doğrulaması yapın

### 2. Yeni Proje Oluşturma

1. Neon dashboard'a giriş yapın
2. "Create Project" butonuna tıklayın
3. Proje adını girin (örn: `demo-vitrin`)
4. Region seçin (Avrupa için `eu-central-1` önerilir)
5. "Create Project" ile projeyi oluşturun

### 3. Connection String Alma

1. Proje dashboard'unda "Connection Details" bölümüne gidin
2. "Connection string" kısmından connection string'i kopyalayın
3. Format: `postgresql://username:password@ep-xxx-xxx.region.aws.neon.tech/neondb?sslmode=require`

### 4. Environment Variables Ayarlama

1. Proje root dizininde `.env.local` dosyasını açın
2. Aşağıdaki satırları ekleyin:

```bash
# Neon PostgreSQL Configuration
DATABASE_URL="postgresql://username:password@ep-xxx-xxx.region.aws.neon.tech/neondb?sslmode=require"

# Alternatif olarak individual config
NEON_HOST="ep-xxx-xxx.region.aws.neon.tech"
NEON_DATABASE="neondb"
NEON_USERNAME="username"
NEON_PASSWORD="password"
```

### 5. Schema Oluşturma

1. Neon dashboard'unda "SQL Editor" sekmesine gidin
2. `scripts/neon-postgresql-schema.sql` dosyasının içeriğini kopyalayın
3. SQL Editor'e yapıştırın
4. "Run" butonuna tıklayarak schema'yı oluşturun

### 6. Bağımlılık Kurulumu

```bash
npm install @neondatabase/serverless
```

### 7. Projeyi Yeniden Başlatma

```bash
npm run dev
```

## 🔍 Doğrulama

Proje başladığında terminal çıktısında şunları görmelisiniz:

```
🔧 Neon PostgreSQL Config: {
  host: 'ep-xxx-xxx.region.aws.neon.tech',
  database: 'neondb',
  username: 'username'
}
✅ Neon PostgreSQL database connected
Using Neon PostgreSQL for query: SELECT * FROM demos...
```

## 📊 Veritabanı Yapısı

Schema oluşturulduğunda aşağıdaki tablolar oluşturulur:

### Ana Tablolar
- `demos` - Demo projeler
- `categories` - Kategoriler
- `pages` - Dinamik sayfalar
- `menus` - Menü yapısı
- `menu_items` - Menü öğeleri
- `packages` - Paketler
- `contacts` - İletişim mesajları

### Blog Tabloları
- `blog_posts` - Blog yazıları
- `faqs` - Sık sorulan sorular

### Analytics Tabloları
- `demo_views` - Demo görüntüleme istatistikleri
- `page_views` - Sayfa görüntüleme istatistikleri
- `active_visitors` - Aktif ziyaretçi sayısı

### Diğer Tablolar
- `notifications` - Bildirimler
- `popups` - Popup'lar
- `testimonials` - Müşteri yorumları
- `appointments` - Randevular
- `quote_requests` - Teklif talepleri
- `newsletter` - Newsletter aboneleri

## 🔐 Güvenlik

- Tüm tablolarda Row Level Security (RLS) etkinleştirildi
- Public erişim politikaları yapılandırıldı
- Admin kontrolleri frontend'de yapılıyor

## 🚀 Avantajlar

### Neon PostgreSQL vs MySQL
- ✅ **Serverless**: Otomatik ölçeklendirme
- ✅ **Hızlı**: Daha iyi performans
- ✅ **Modern**: JSONB, Array desteği
- ✅ **Güvenli**: SSL, RLS desteği
- ✅ **Ücretsiz**: 3GB storage, 10GB transfer
- ✅ **Kolay**: Otomatik backup, monitoring

### Performans İyileştirmeleri
- UUID primary keys
- Optimized indexes
- JSONB for flexible content
- Array support for features/technologies
- Automatic updated_at triggers

## 🔧 Sorun Giderme

### Bağlantı Hatası
```bash
❌ Neon connection error: connection failed
```
**Çözüm**: Connection string'i kontrol edin, SSL ayarlarını doğrulayın.

### Schema Hatası
```bash
❌ Query execution error: relation "demos" does not exist
```
**Çözüm**: Schema dosyasını tekrar çalıştırın.

### Environment Variables
```bash
❌ Neon database configuration not found
```
**Çözüm**: `.env.local` dosyasında `DATABASE_URL` veya `NEON_HOST` tanımlı olduğundan emin olun.

## 📈 Monitoring

Neon dashboard'unda şunları izleyebilirsiniz:
- Database kullanımı
- Query performansı
- Connection sayısı
- Storage kullanımı

## 🔄 Geri Dönüş

MySQL'e geri dönmek için:
1. `.env.local` dosyasından Neon ayarlarını kaldırın
2. MySQL ayarlarını geri ekleyin
3. Projeyi yeniden başlatın

## 📞 Destek

- [Neon Documentation](https://neon.tech/docs)
- [Neon Community](https://neon.tech/community)
- [GitHub Issues](https://github.com/neondatabase/neon)

---

**Not**: Bu rehber projenizi Neon PostgreSQL'e geçirmek için tasarlanmıştır. Veriler önemli değil, sadece yapı oluşturulacak.
