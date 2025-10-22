# SQLite Kurulum Rehberi

Bu proje artık SQLite veritabanı kullanmaktadır. MySQL'den SQLite'a geçiş tamamlanmıştır.

## Kurulum Adımları

### 1. Bağımlılıkları Yükleyin

```bash
npm install
```

### 2. SQLite Veritabanını Başlatın

```bash
npm run init-db
```

Bu komut:
- `ajans1.db` SQLite veritabanı dosyasını oluşturur
- Tüm tabloları ve verileri içe aktarır
- Gerekli indeksleri oluşturur

### 3. Environment Variables

`.env.local` dosyası oluşturun ve aşağıdaki ayarları ekleyin:

```env
# SQLite Database Configuration
DB_PATH="./ajans1.db"
```

### 4. Uygulamayı Başlatın

```bash
npm run dev
```

## SQLite Avantajları

- **Dosya tabanlı**: Ayrı bir veritabanı sunucusu gerektirmez
- **Hızlı**: Yerel dosya sistemi üzerinde çalışır
- **Taşınabilir**: Veritabanı dosyası kolayca yedeklenebilir
- **Sıfır konfigürasyon**: Kurulum ve yapılandırma gerektirmez
- **ACID uyumlu**: Güvenilir veri işlemleri

## Veritabanı Dosyası

- **Konum**: Proje kök dizininde `ajans1.db`
- **Boyut**: Yaklaşık 1-5 MB (veri miktarına bağlı)
- **Yedekleme**: Dosyayı kopyalayarak yedekleyebilirsiniz

## Sorun Giderme

### Veritabanı Bulunamıyor Hatası

```bash
npm run init-db
```

### Bağımlılık Hataları

```bash
npm install better-sqlite3 @types/better-sqlite3
```

### Veritabanı Kilidi Hatası

SQLite dosyasının başka bir işlem tarafından kullanılmadığından emin olun.

## Performans Optimizasyonları

SQLite veritabanı aşağıdaki optimizasyonlarla yapılandırılmıştır:

- **WAL Mode**: Daha iyi eşzamanlılık
- **Cache Size**: 10MB önbellek
- **Foreign Keys**: Referans bütünlüğü
- **İndeksler**: Hızlı sorgu performansı

## Migration Notları

MySQL'den SQLite'a geçişte yapılan değişiklikler:

- `AUTO_INCREMENT` → `AUTOINCREMENT`
- `TINYINT(1)` → `INTEGER`
- `VARCHAR(255)` → `TEXT`
- `ENGINE=InnoDB` → Kaldırıldı
- `CHARSET` ve `COLLATE` → Kaldırıldı
- `ON UPDATE CURRENT_TIMESTAMP` → Trigger ile çözüldü

## API Değişiklikleri

Mevcut API endpoint'leri aynı şekilde çalışmaya devam eder. Sadece veritabanı bağlantısı değişmiştir.

## Yedekleme

```bash
# Veritabanını yedekle
cp ajans1.db ajans1_backup_$(date +%Y%m%d).db

# Veritabanını geri yükle
cp ajans1_backup_20250114.db ajans1.db
```
