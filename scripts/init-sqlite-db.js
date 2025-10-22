const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

// SQLite database path
const dbPath = path.join(process.cwd(), 'ajans1.db');
const sqlPath = path.join(__dirname, '..', 'ajans1_db_sqlite.sql');

console.log('🗄️ SQLite database initializing...');
console.log('📁 Database path:', dbPath);
console.log('📄 SQL file:', sqlPath);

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

// SQL dosyasını oku
if (!fs.existsSync(sqlPath)) {
  console.error('❌ SQL file not found:', sqlPath);
  process.exit(1);
}

console.log('📖 Reading SQL file...');
const sqlContent = fs.readFileSync(sqlPath, 'utf8');

// SQL'i satırlara böl
const statements = sqlContent
  .split(';')
  .map(stmt => stmt.trim())
  .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));

console.log(`📝 Found ${statements.length} SQL statements`);

// Her statement'ı çalıştır
let successCount = 0;
let errorCount = 0;

for (let i = 0; i < statements.length; i++) {
  const statement = statements[i];
  
  try {
    if (statement.trim()) {
      db.exec(statement);
      successCount++;
      
      if (i % 100 === 0) {
        console.log(`⏳ Progress: ${i}/${statements.length} (${Math.round(i/statements.length*100)}%)`);
      }
    }
  } catch (error) {
    errorCount++;
    console.error(`❌ Error in statement ${i + 1}:`, error.message);
    console.error('Statement:', statement.substring(0, 100) + '...');
  }
}

console.log('✅ Database initialization completed!');
console.log(`📊 Success: ${successCount}, Errors: ${errorCount}`);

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
  
} catch (error) {
  console.error('❌ Test query error:', error.message);
}

db.close();
console.log('🎉 SQLite database ready!');