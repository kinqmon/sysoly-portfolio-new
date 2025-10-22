const mysql = require('mysql2/promise');
const fs = require('fs').promises;
const path = require('path');

async function createNewTables() {
  const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 8889,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'ajans1_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });

  try {
    console.log('📦 Yeni tablolar oluşturuluyor...\n');

    const sqlFiles = [
      'mysql/014_create_users_table.sql',
      'mysql/015_create_email_system.sql',
      'mysql/016_create_blog_advanced.sql',
      'mysql/017_create_appointments_table.sql',
      'mysql/018_create_security_tables.sql'
    ];

    for (const sqlFile of sqlFiles) {
      const filePath = path.join(__dirname, sqlFile);
      console.log(`📄 ${sqlFile} dosyası işleniyor...`);
      
      const sql = await fs.readFile(filePath, 'utf8');
      const statements = sql.split(';').filter(stmt => stmt.trim());
      
      for (const statement of statements) {
        if (statement.trim()) {
          try {
            await pool.execute(statement);
          } catch (error) {
            // Tablo zaten varsa veya kolon varsa hatayı görmezden gel
            if (!error.message.includes('already exists') && 
                !error.message.includes('Duplicate')) {
              console.warn(`⚠️  Uyarı: ${error.message}`);
            }
          }
        }
      }
      
      console.log(`✅ ${sqlFile} tamamlandı`);
    }

    // Admin kullanıcısı için hash oluştur (bcrypt yerine basit hash)
    const crypto = require('crypto');
    const password = 'Admin123!';
    const hash = crypto.createHash('sha256').update(password).digest('hex');
    
    // Admin kullanıcısını ekle veya güncelle
    await pool.execute(`
      INSERT INTO users (id, username, email, password_hash, full_name, role, is_active, is_email_verified) 
      VALUES (UUID(), 'admin', 'admin@example.com', ?, 'Admin User', 'admin', true, true)
      ON DUPLICATE KEY UPDATE password_hash = ?
    `, [hash, hash]);

    console.log('\n✅ Tüm tablolar başarıyla oluşturuldu!');
    console.log('\n📝 Varsayılan Admin Bilgileri:');
    console.log('   Username: admin');
    console.log('   E-posta: admin@example.com');
    console.log('   Şifre: Admin123!');

    await pool.end();
  } catch (error) {
    console.error('❌ Hata:', error);
    await pool.end();
    process.exit(1);
  }
}

createNewTables();

