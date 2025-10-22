const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

// SQLite database path
const dbPath = path.join(process.cwd(), 'ajans1.db');

console.log('🗄️ Creating simple SQLite database...');

// Eski database'i sil
if (fs.existsSync(dbPath)) {
  console.log('🗑️ Removing old database...');
  fs.unlinkSync(dbPath);
}

// Yeni database oluştur
const db = new Database(dbPath);

// SQLite optimizasyonları
db.pragma('journal_mode = WAL');
db.pragma('synchronous = NORMAL');
db.pragma('cache_size = 1000');
db.pragma('foreign_keys = ON');
db.pragma('busy_timeout = 30000');

console.log('✅ SQLite database created');

// Temel tabloları oluştur
const createTables = `
-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  icon TEXT,
  color TEXT,
  is_active INTEGER DEFAULT 1,
  sort_order INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Menus table
CREATE TABLE IF NOT EXISTS menus (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  is_active INTEGER DEFAULT 1,
  display_order INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Menu items table
CREATE TABLE IF NOT EXISTS menu_items (
  id TEXT PRIMARY KEY,
  menu_id TEXT NOT NULL,
  page_id TEXT,
  label TEXT NOT NULL,
  url TEXT,
  parent_id TEXT,
  display_order INTEGER DEFAULT 0,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (menu_id) REFERENCES menus(id),
  FOREIGN KEY (parent_id) REFERENCES menu_items(id)
);

-- Demos table
CREATE TABLE IF NOT EXISTS demos (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  price INTEGER DEFAULT 0,
  demo_url TEXT,
  is_active INTEGER DEFAULT 1,
  images TEXT DEFAULT '[]',
  features TEXT DEFAULT '[]',
  technologies TEXT DEFAULT '[]',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Packages table
CREATE TABLE IF NOT EXISTS packages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price INTEGER DEFAULT 0,
  features TEXT DEFAULT '[]',
  is_popular INTEGER DEFAULT 0,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Pages table
CREATE TABLE IF NOT EXISTS pages (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT DEFAULT '[]',
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Blog posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT,
  excerpt TEXT,
  featured_image TEXT,
  category_id TEXT,
  tags TEXT DEFAULT '[]',
  is_published INTEGER DEFAULT 0,
  published_at TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Blog categories table
CREATE TABLE IF NOT EXISTS blog_categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  company TEXT,
  content TEXT NOT NULL,
  rating INTEGER DEFAULT 5,
  image TEXT,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Contacts table
CREATE TABLE IF NOT EXISTS contacts (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  message TEXT,
  type TEXT DEFAULT 'info',
  is_read INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Analytics tables
CREATE TABLE IF NOT EXISTS page_views (
  id TEXT PRIMARY KEY,
  page_slug TEXT,
  page_title TEXT,
  page_type TEXT,
  demo_id TEXT,
  visitor_ip TEXT,
  visitor_id TEXT,
  user_agent TEXT,
  referrer TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS active_visitors (
  id TEXT PRIMARY KEY,
  visitor_id TEXT UNIQUE NOT NULL,
  current_page TEXT,
  user_agent TEXT,
  last_seen TEXT DEFAULT CURRENT_TIMESTAMP,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
`;

// Tabloları oluştur
db.exec(createTables);
console.log('✅ Tables created');

// Örnek veriler ekle
const insertData = `
-- Categories
INSERT OR REPLACE INTO categories (id, name, slug, description, icon, color, is_active, sort_order) VALUES
('cat-1', 'Web Sitesi', 'web-sitesi', 'Kurumsal ve e-ticaret web siteleri', '🌐', '#3B82F6', 1, 1),
('cat-2', 'Mobil Uygulama', 'mobil-uygulama', 'iOS ve Android mobil uygulamalar', '📱', '#10B981', 1, 2),
('cat-3', 'Özel Yazılım', 'ozel-yazilim', 'İşletmelere özel yazılım çözümleri', '⚙️', '#8B5CF6', 1, 3),
('cat-4', 'E-Ticaret', 'e-ticaret', 'Online satış platformları', '🛒', '#F59E0B', 1, 4),
('cat-5', 'Kurumsal', 'kurumsal', 'Kurumsal web siteleri', '🏢', '#EF4444', 1, 5);

-- Menus
INSERT OR REPLACE INTO menus (id, name, slug, description, is_active, display_order) VALUES
('menu-1', 'Ana Menü', 'ana-menu', 'Ana navigasyon menüsü', 1, 1),
('menu-2', 'Footer Menü', 'footer-menu', 'Footer navigasyon menüsü', 1, 2),
('menu-3', 'Hizmetler', 'hizmetler', 'Hizmetler menüsü', 1, 3);

-- Menu Items
INSERT OR REPLACE INTO menu_items (id, menu_id, page_id, label, url, parent_id, display_order, is_active) VALUES
('item-1', 'menu-1', NULL, 'Ana Sayfa', '/', NULL, 1, 1),
('item-2', 'menu-1', NULL, 'Hakkımızda', '/hakkimizda', NULL, 2, 1),
('item-3', 'menu-1', NULL, 'Hizmetlerimiz', '/hizmetlerimiz', NULL, 3, 1),
('item-4', 'menu-1', NULL, 'Demolarımız', '/demolarimiz', NULL, 4, 1),
('item-5', 'menu-1', NULL, 'Paketlerimiz', '/paketlerimiz', NULL, 5, 1),
('item-6', 'menu-1', NULL, 'Blog', '/blog', NULL, 6, 1),
('item-7', 'menu-1', NULL, 'İletişim', '/iletisim', NULL, 7, 1);

-- Demos
INSERT OR REPLACE INTO demos (id, title, description, category, price, demo_url, is_active, images, features, technologies) VALUES
('demo-1', 'Modern E-Ticaret Sitesi', 'Responsive tasarım, güvenli ödeme sistemi ve admin paneli ile tam özellikli e-ticaret sitesi.', 'E-Ticaret', 25000, 'https://demo1.example.com', 1, '["/placeholder.svg", "/placeholder.svg"]', '["Responsive Tasarım", "Güvenli Ödeme", "Admin Panel", "SEO Optimizasyonu"]', '["React", "Next.js", "Node.js", "MySQL"]'),
('demo-2', 'Kurumsal Web Sitesi', 'Profesyonel kurumsal kimlik ve modern tasarım ile işletmenizi dijitale taşıyın.', 'Kurumsal', 15000, 'https://demo2.example.com', 1, '["/placeholder.svg", "/placeholder.svg"]', '["Modern Tasarım", "Hızlı Yükleme", "SEO Dostu", "Mobil Uyumlu"]', '["Next.js", "TypeScript", "Tailwind CSS"]'),
('demo-3', 'Mobil Uygulama', 'iOS ve Android platformları için native mobil uygulama geliştirme.', 'Mobil Uygulama', 35000, 'https://demo3.example.com', 1, '["/placeholder.svg", "/placeholder.svg"]', '["Native Performance", "Offline Support", "Push Notifications", "App Store Ready"]', '["React Native", "Expo", "Firebase"]'),
('demo-4', 'Özel Yazılım', 'İşletmenize özel yazılım çözümleri ve otomasyon sistemleri.', 'Özel Yazılım', 50000, 'https://demo4.example.com', 1, '["/placeholder.svg", "/placeholder.svg"]', '["Custom Development", "API Integration", "Database Design", "User Management"]', '["Node.js", "PostgreSQL", "Docker"]');

-- Packages
INSERT OR REPLACE INTO packages (id, name, description, price, features, is_popular, is_active) VALUES
('pkg-1', 'Temel Paket', 'Küçük işletmeler için ideal başlangıç paketi', 5000, '["5 Sayfa", "Responsive Tasarım", "SEO Temel", "1 Yıl Hosting"]', 0, 1),
('pkg-2', 'Profesyonel Paket', 'Orta ölçekli işletmeler için kapsamlı çözüm', 12000, '["10 Sayfa", "Responsive Tasarım", "SEO Gelişmiş", "Admin Panel", "2 Yıl Hosting"]', 1, 1),
('pkg-3', 'Premium Paket', 'Büyük işletmeler için tam özellikli çözüm', 25000, '["Sınırsız Sayfa", "Responsive Tasarım", "SEO Premium", "Admin Panel", "E-Ticaret", "3 Yıl Hosting"]', 0, 1);

-- Pages
INSERT OR REPLACE INTO pages (id, title, slug, content, is_active) VALUES
('page-1', 'Hakkımızda', 'hakkimizda', '[{"type": "heading", "content": "Hakkımızda", "level": 1}, {"type": "paragraph", "content": "Biz, modern web teknolojileri ile işletmenizi dijital dünyada öne çıkaran profesyonel bir ekibiz. 10 yılı aşkın deneyimimizle, müşterilerimize en kaliteli hizmeti sunmaya odaklanıyoruz."}, {"type": "heading", "content": "Misyonumuz", "level": 2}, {"type": "paragraph", "content": "Teknolojinin gücünü kullanarak işletmelerin dijital dönüşümüne öncülük etmek ve onlara rekabet avantajı sağlamak."}, {"type": "heading", "content": "Vizyonumuz", "level": 2}, {"type": "paragraph", "content": "Türkiye''nin en güvenilir ve yenilikçi web geliştirme ajansı olmak."}]', 1),
('page-2', 'İletişim', 'iletisim', '[{"type": "heading", "content": "İletişim", "level": 1}, {"type": "paragraph", "content": "Bizimle iletişime geçmek için aşağıdaki bilgileri kullanabilirsiniz."}, {"type": "heading", "content": "İletişim Bilgileri", "level": 2}, {"type": "paragraph", "content": "📧 E-posta: info@webajans.com\\n📞 Telefon: +90 212 555 0123\\n📍 Adres: İstanbul, Türkiye"}]', 1),
('page-3', 'Hizmetlerimiz', 'hizmetlerimiz', '[{"type": "heading", "content": "Hizmetlerimiz", "level": 1}, {"type": "paragraph", "content": "Size en uygun dijital çözümleri sunuyoruz."}, {"type": "heading", "content": "Web Tasarım", "level": 2}, {"type": "paragraph", "content": "Modern ve kullanıcı dostu web siteleri tasarlıyoruz."}, {"type": "heading", "content": "E-Ticaret", "level": 2}, {"type": "paragraph", "content": "Güvenli ve hızlı e-ticaret platformları geliştiriyoruz."}]', 1);

-- Blog Categories
INSERT OR REPLACE INTO blog_categories (id, name, slug, description, is_active) VALUES
('blog-cat-1', 'Web Tasarım', 'web-tasarim', 'Web tasarım ve geliştirme konuları', 1),
('blog-cat-2', 'E-Ticaret', 'e-ticaret', 'E-ticaret çözümleri ve stratejileri', 1),
('blog-cat-3', 'SEO', 'seo', 'Arama motoru optimizasyonu', 1);

-- Blog Posts
INSERT OR REPLACE INTO blog_posts (id, title, slug, content, excerpt, featured_image, category_id, tags, is_published, published_at) VALUES
('blog-1', '2024 Web Tasarım Trendleri', '2024-web-tasarim-trendleri', 'Bu yıl web tasarımda öne çıkan trendler...', '2024 yılında web tasarımda dikkat çeken trendler ve gelecek öngörüleri.', '/placeholder.svg', 'blog-cat-1', '["web tasarım", "trendler", "2024"]', 1, '2024-01-15 10:00:00'),
('blog-2', 'E-Ticaret Sitesi Kurarken Dikkat Edilmesi Gerekenler', 'e-ticaret-sitesi-kurarken-dikkat-edilmesi-gerekenler', 'E-ticaret sitesi kurarken dikkat edilmesi gereken önemli noktalar...', 'Başarılı bir e-ticaret sitesi kurmak için bilmeniz gereken her şey.', '/placeholder.svg', 'blog-cat-2', '["e-ticaret", "site kurma", "rehber"]', 1, '2024-01-10 14:30:00');

-- Testimonials
INSERT OR REPLACE INTO testimonials (id, name, company, content, rating, image, is_active) VALUES
('test-1', 'Ahmet Yılmaz', 'ABC Şirketi', 'Web sitemiz için harika bir iş çıkardılar. Profesyonel yaklaşımları ve kaliteli hizmetleri için teşekkürler.', 5, '/placeholder-user.jpg', 1),
('test-2', 'Fatma Demir', 'XYZ Ltd.', 'E-ticaret sitemiz çok başarılı oldu. Müşteri memnuniyeti arttı ve satışlarımız 3 katına çıktı.', 5, '/placeholder-user.jpg', 1),
('test-3', 'Mehmet Kaya', 'DEF A.Ş.', 'Mobil uygulamamız için çalıştılar. Sonuç mükemmel, kullanıcılar çok memnun.', 5, '/placeholder-user.jpg', 1);
`;

// Verileri ekle
db.exec(insertData);
console.log('✅ Sample data inserted');

// Test queries
console.log('\n🧪 Testing database...');

try {
  // Tables count
  const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all();
  console.log(`📋 Tables created: ${tables.length}`);
  
  // Sample data
  const demos = db.prepare("SELECT COUNT(*) as count FROM demos").get();
  console.log(`🎯 Demos: ${demos.count}`);
  
  const categories = db.prepare("SELECT COUNT(*) as count FROM categories").get();
  console.log(`📂 Categories: ${categories.count}`);
  
  const menus = db.prepare("SELECT COUNT(*) as count FROM menus").get();
  console.log(`🍽️ Menus: ${menus.count}`);
  
  const pages = db.prepare("SELECT COUNT(*) as count FROM pages").get();
  console.log(`📄 Pages: ${pages.count}`);
  
  const packages = db.prepare("SELECT COUNT(*) as count FROM packages").get();
  console.log(`📦 Packages: ${packages.count}`);
  
} catch (error) {
  console.error('❌ Test query error:', error.message);
}

db.close();
console.log('🎉 Simple SQLite database ready!');
