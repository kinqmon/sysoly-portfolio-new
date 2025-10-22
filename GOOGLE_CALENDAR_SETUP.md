# Google Calendar Entegrasyonu Kurulum Rehberi

Bu rehber, randevuların Google Calendar'a otomatik olarak senkronize edilmesi için gerekli adımları içerir.

## 📋 Gereksinimler

- Google hesabı
- Google Cloud Console erişimi
- Node.js projesi çalışıyor olmalı

## 🚀 Adım Adım Kurulum

### 1. Google Cloud Console'da Proje Oluşturma

1. [Google Cloud Console](https://console.cloud.google.com/) adresine gidin
2. Yeni bir proje oluşturun veya mevcut bir projeyi seçin
3. Sol menüden **APIs & Services > Library** seçin
4. "Google Calendar API" aratın ve **Enable** butonuna tıklayın

### 2. OAuth 2.0 Credentials Oluşturma

1. **APIs & Services > Credentials** sayfasına gidin
2. **Create Credentials > OAuth client ID** seçin
3. **Application type**: Web application
4. **Name**: "Ajans Calendar Integration" (veya istediğiniz bir isim)
5. **Authorized redirect URIs** bölümüne ekleyin:
   ```
   http://localhost:3002/api/auth/google/callback
   https://yourdomain.com/api/auth/google/callback
   ```
6. **Create** butonuna tıklayın
7. **Client ID** ve **Client Secret**'i kaydedin

### 3. Refresh Token Alma

Bu adım için bir test scripti çalıştırmanız gerekiyor:

1. Projenizde yeni bir dosya oluşturun: `scripts/get-google-token.js`

```javascript
const { google } = require('googleapis');
const readline = require('readline');

const CLIENT_ID = 'YOUR_CLIENT_ID';
const CLIENT_SECRET = 'YOUR_CLIENT_SECRET';
const REDIRECT_URI = 'http://localhost:3002/api/auth/google/callback';

const oauth2Client = new google.auth.OAuth2(
  CLIENT_ID,
  CLIENT_SECRET,
  REDIRECT_URI
);

const SCOPES = ['https://www.googleapis.com/auth/calendar'];

const authUrl = oauth2Client.generateAuthUrl({
  access_type: 'offline',
  scope: SCOPES,
  prompt: 'consent'
});

console.log('Bu URL\'yi tarayıcınızda açın:', authUrl);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('URL\'den aldığınız kodu buraya yapıştırın: ', async (code) => {
  rl.close();
  try {
    const { tokens } = await oauth2Client.getToken(code);
    console.log('\nRefresh Token:', tokens.refresh_token);
    console.log('\nBu token\'ı .env dosyanıza ekleyin:');
    console.log(`GOOGLE_CALENDAR_REFRESH_TOKEN="${tokens.refresh_token}"`);
  } catch (error) {
    console.error('Token alınırken hata:', error);
  }
});
```

2. Script'i çalıştırın:
```bash
node scripts/get-google-token.js
```

3. Çıkan URL'yi tarayıcıda açın
4. Google hesabınızla giriş yapın ve izinleri onaylayın
5. Yönlendirilen URL'den `code` parametresini kopyalayın
6. Terminal'e yapıştırın ve Enter'a basın
7. Çıkan **Refresh Token**'ı kopyalayın

### 4. Environment Variables Ayarlama

`.env` dosyanıza aşağıdaki değerleri ekleyin:

```env
GOOGLE_CALENDAR_CLIENT_ID="your-client-id.apps.googleusercontent.com"
GOOGLE_CALENDAR_CLIENT_SECRET="your-client-secret"
GOOGLE_CALENDAR_REDIRECT_URI="http://localhost:3002/api/auth/google/callback"
GOOGLE_CALENDAR_REFRESH_TOKEN="your-refresh-token"
GOOGLE_CALENDAR_ID="primary"
```

### 5. Veritabanı Güncelleme

Appointments tablosuna `google_calendar_event_id` sütunu ekleyin:

```sql
ALTER TABLE appointments 
ADD COLUMN google_calendar_event_id VARCHAR(255) NULL 
AFTER notes;
```

## ✅ Test Etme

1. Sunucuyu yeniden başlatın:
```bash
npm run dev
```

2. `/randevu` sayfasından bir randevu oluşturun

3. Google Calendar'ınızı kontrol edin - randevu orada görünmelidir!

## 🔧 Nasıl Çalışır?

### Randevu Oluşturma
- Yeni randevu oluşturulduğunda:
  - ✅ Veritabanına kaydedilir
  - ✅ Google Calendar'a event olarak eklenir
  - ✅ Event ID veritabanında saklanır
  - ✅ Müşteriye e-posta gönderilir

### Randevu Güncelleme
- Randevu durumu değiştiğinde:
  - ⏳ Pending → Başlıkta emoji güncellenir
  - ✅ Confirmed → ✅ emoji eklenir
  - ✔️ Completed → ✔️ emoji eklenir
  - ❌ Cancelled → Calendar'dan silinir

### Randevu Silme
- Randevu silindiğinde:
  - ❌ Veritabanından silinir
  - ❌ Google Calendar'dan silinir

## 🎨 Özelleştirme

### Farklı Calendar Kullanma

Primary yerine başka bir takvim kullanmak için:

1. [Google Calendar](https://calendar.google.com) açın
2. Sol taraftaki takvim listesinden istediğiniz takvimin ayarlarına gidin
3. "Integrate calendar" bölümünden **Calendar ID**'yi kopyalayın
4. `.env` dosyasında güncelleyin:
```env
GOOGLE_CALENDAR_ID="your-specific-calendar-id@group.calendar.google.com"
```

### Etkinlik Renklerini Değiştirme

`lib/google-calendar/client.ts` dosyasında `colorId` ekleyebilirsiniz:

```typescript
const event = {
  summary: eventData.summary,
  description: eventData.description,
  colorId: '9', // 1-11 arası değer (Google'ın renk paleti)
  // ...
}
```

**Renk ID'leri:**
- 1: Lavanta
- 2: Yeşil
- 3: Mor
- 4: Pembe
- 5: Sarı
- 6: Turuncu
- 7: Turkuaz
- 8: Gri
- 9: Mavi
- 10: Yeşil
- 11: Kırmızı

## 🐛 Sorun Giderme

### "Calendar event creation failed" Hatası

1. Credentials'ların doğru olduğundan emin olun
2. Google Calendar API'nin enabled olduğunu kontrol edin
3. Refresh token'ın süresi dolmuş olabilir - yeni token alın

### "Insufficient Permission" Hatası

1. OAuth consent screen'de calendar scope'unun ekli olduğundan emin olun
2. Yeni token alırken `prompt: 'consent'` parametresini kullanın

### Randevu Calendar'da Görünmüyor

1. `.env` dosyasındaki `GOOGLE_CALENDAR_ID` değerini kontrol edin
2. Console loglarında hata var mı bakın
3. Google Calendar'ı yenileyin (F5)

## 📚 Daha Fazla Bilgi

- [Google Calendar API Docs](https://developers.google.com/calendar/api/guides/overview)
- [OAuth 2.0 for Web Server Applications](https://developers.google.com/identity/protocols/oauth2/web-server)
- [googleapis npm package](https://www.npmjs.com/package/googleapis)

## 🎉 Tamamlandı!

Artık tüm randevularınız otomatik olarak Google Calendar'a senkronize olacak! 🚀

