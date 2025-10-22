# cPanel Deployment Rehberi

## 🚀 Production'a Yayınlama Adımları

### 1. Dosyaları cPanel'e Yükleme

1. **Tüm dosyaları ZIP'le**:
   ```bash
   # Proje klasöründe
   zip -r ajans1-production.zip . -x "node_modules/*" ".next/*" ".git/*" "*.log"
   ```

2. **cPanel File Manager'da**:
   - `public_html` klasörüne gidin
   - ZIP dosyasını yükleyin
   - ZIP'i çıkarın

### 2. Environment Variables Ayarlama

cPanel'de `.env.local` dosyası oluşturun:

```env
# Database Configuration (cPanel MySQL)
DB_HOST="localhost"
DB_USER="your_cpanel_db_user"
DB_PASSWORD="your_cpanel_db_password"
DB_NAME="your_cpanel_db_name"
DB_PORT="3306"

# Next.js Configuration
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="your-super-secret-key-change-this-in-production"

# App URL (Domain adınızı yazın)
NEXT_PUBLIC_APP_URL="https://yourdomain.com"
NEXT_PUBLIC_SITE_URL="https://yourdomain.com"

# JWT Secret
JWT_SECRET="your-jwt-secret-key-change-in-production"

# Email Configuration (cPanel Email)
EMAIL_SERVICE="nodemailer"
SMTP_HOST="mail.yourdomain.com"
SMTP_PORT="587"
SMTP_SECURE="false"
SMTP_USER="noreply@yourdomain.com"
SMTP_PASSWORD="your-email-password"
EMAIL_FROM="noreply@yourdomain.com"
```

### 3. MySQL Veritabanı Kurulumu

1. **cPanel MySQL Database**:
   - Yeni veritabanı oluşturun
   - Kullanıcı oluşturun ve veritabanına bağlayın
   - SQL dosyasını import edin

2. **Veritabanı Tablolarını Oluşturun**:
   ```sql
   -- Bu SQL'i cPanel phpMyAdmin'de çalıştırın
   -- (Mevcut veritabanı yapısını kullanın)
   ```

### 4. Node.js Kurulumu

1. **cPanel Node.js Selector**:
   - Node.js versiyonu seçin (18.x veya üzeri)
   - `npm install` çalıştırın
   - `npm run build` çalıştırın

2. **Start Script**:
   ```bash
   npm run start:prod
   ```

### 5. Domain Ayarları

1. **Subdomain veya Addon Domain**:
   - `yourdomain.com` → `public_html` klasörüne yönlendirin

2. **SSL Sertifikası**:
   - Let's Encrypt SSL aktif edin

### 6. Performance Optimizasyonları

1. **Caching**:
   - Browser caching aktif edin
   - Gzip compression aktif edin

2. **CDN** (Opsiyonel):
   - Cloudflare kullanın

### 7. Güvenlik Ayarları

1. **File Permissions**:
   ```bash
   chmod 755 public_html
   chmod 644 .env.local
   ```

2. **Firewall**:
   - Gereksiz portları kapatın

### 8. Monitoring

1. **Error Logs**:
   - cPanel Error Logs'u kontrol edin

2. **Performance**:
   - Google PageSpeed Insights test edin

## 🔧 Troubleshooting

### Yaygın Sorunlar:

1. **500 Internal Server Error**:
   - `.env.local` dosyasını kontrol edin
   - Node.js versiyonunu kontrol edin
   - Error logs'u kontrol edin

2. **Database Connection Error**:
   - MySQL credentials'ları kontrol edin
   - Database host'unu kontrol edin

3. **Build Error**:
   - Node.js versiyonunu kontrol edin
   - `npm install` tekrar çalıştırın

### Test Checklist:

- [ ] Ana sayfa yükleniyor
- [ ] Menü öğeleri çalışıyor
- [ ] Alt menüler dropdown olarak açılıyor
- [ ] Sayfalar 404 vermiyor
- [ ] Admin paneli çalışıyor
- [ ] Formlar çalışıyor
- [ ] Email gönderimi çalışıyor

## 📞 Destek

Sorun yaşarsanız:
1. cPanel Error Logs'u kontrol edin
2. Browser Developer Tools'u kontrol edin
3. Network tab'ında API isteklerini kontrol edin
