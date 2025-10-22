# Vercel Deployment Rehberi

## 🚀 Hızlı Deploy

### 1. Vercel Dashboard'da Environment Variables Ayarlayın

Vercel projenizde **Settings > Environment Variables** bölümüne gidin:

```bash
# Database Configuration (Zorunlu)
DB_HOST=your-database-host
DB_USER=your-database-user
DB_PASSWORD=your-database-password
DB_NAME=ajans1
DB_PORT=3306

# App Configuration (Zorunlu)
NEXT_PUBLIC_APP_URL=https://your-vercel-domain.vercel.app
NEXTAUTH_URL=https://your-vercel-domain.vercel.app
NEXTAUTH_SECRET=your-secret-key-here
JWT_SECRET=your-jwt-secret-here
```

### 2. Database Seçenekleri

#### A) Turso (Ücretsiz SQLite) - Önerilen
```bash
DB_HOST=libsql://your-database-name.turso.io
DB_USER=your-username
DB_PASSWORD=your-password
DB_NAME=ajans1
DB_PORT=0
```

#### B) Supabase (Ücretsiz PostgreSQL)
```bash
DB_HOST=db.your-project.supabase.co
DB_USER=postgres
DB_PASSWORD=your-password
DB_NAME=postgres
DB_PORT=5432
```

#### C) PlanetScale (Ücretsiz MySQL)
```bash
DB_HOST=your-cluster.mysql.planetscale.com
DB_USER=your-username
DB_PASSWORD=your-password
DB_NAME=ajans1
DB_PORT=3306
```

### 3. Local Development

Local'de çalıştırmak için `.env.local` dosyası oluşturun:

```bash
# .env.local
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=ajans1
DB_PORT=8889
NEXT_PUBLIC_APP_URL=http://localhost:3002
NEXTAUTH_URL=http://localhost:3002
NEXTAUTH_SECRET=your-secret-key
JWT_SECRET=your-jwt-secret
```

### 4. Deploy

1. GitHub'a push edin
2. Vercel otomatik deploy edecek
3. Environment variables'ları ayarlayın
4. Deploy tamamlandıktan sonra test edin

## 🔧 Sorun Giderme

### Database Connection Error
- Environment variables'ları kontrol edin
- Database host'un doğru olduğundan emin olun
- Port numarasının doğru olduğundan emin olun

### Build Error
- `npm run build` komutunu local'de test edin
- TypeScript hatalarını kontrol edin
- Dependencies'leri kontrol edin

## 📊 Test

Deploy sonrası test edin:
- Ana sayfa: `https://your-domain.vercel.app`
- Admin panel: `https://your-domain.vercel.app/admin`
- API endpoints: `https://your-domain.vercel.app/api/demos`
