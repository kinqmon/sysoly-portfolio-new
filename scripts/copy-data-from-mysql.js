const mysql = require('mysql2/promise');
const { Client } = require('pg');

// MySQL bağlantısı
const mysqlConfig = {
  host: 'localhost',
  port: 8889,
  user: 'root',
  password: 'root',
  database: 'ajans1_db'
};

// PostgreSQL (Neon) bağlantısı
const pgConfig = {
  connectionString: 'postgresql://neondb_owner:npg_HkAZ7bCmL3Pl@ep-steep-butterfly-adba2scv-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require',
  ssl: { rejectUnauthorized: false }
};

// Kopyalanacak tablolar (sıralı - foreign key'ler için)
const tables = [
  'about_content',
  'categories',
  'blog_categories',
  'blog_tags',
  'demos',
  'packages',
  'pages',
  'menus',
  'menu_items',
  'popups',
  'testimonials',
  'faqs',
  'blog_posts',
  'users',
  'contacts',
  'quote_requests',
  'newsletter_subscribers'
];

async function copyData() {
  let mysqlConn;
  let pgClient;

  try {
    console.log('🔌 MySQL\'e bağlanıyor...');
    mysqlConn = await mysql.createConnection(mysqlConfig);
    console.log('✅ MySQL bağlantısı başarılı!');

    console.log('🔌 Neon PostgreSQL\'e bağlanıyor...');
    pgClient = new Client(pgConfig);
    await pgClient.connect();
    console.log('✅ Neon bağlantısı başarılı!');
    console.log('');

    let totalCopied = 0;

    for (const table of tables) {
      try {
        // MySQL'den veriyi al
        const [rows] = await mysqlConn.execute(`SELECT * FROM ${table}`);
        
        if (rows.length === 0) {
          console.log(`⏭️  ${table}: Veri yok, atlanıyor`);
          continue;
        }

        // PostgreSQL'e ekle
        let inserted = 0;
        
        for (const row of rows) {
          const columns = Object.keys(row);
          const values = Object.values(row);
          
          // NULL değerleri kontrol et
          const placeholders = values.map((v, i) => `$${i + 1}`).join(', ');
          const columnNames = columns.map(c => `"${c}"`).join(', ');
          
          const insertQuery = `INSERT INTO "${table}" (${columnNames}) VALUES (${placeholders}) ON CONFLICT DO NOTHING`;
          
          try {
            await pgClient.query(insertQuery, values);
            inserted++;
          } catch (err) {
            // Sessiz hata - devam et
          }
        }

        console.log(`✅ ${table}: ${inserted}/${rows.length} kayıt kopyalandı`);
        totalCopied += inserted;

      } catch (error) {
        console.log(`❌ ${table}: ${error.message.substring(0, 60)}`);
      }
    }

    console.log('');
    console.log('════════════════════════════════════════');
    console.log(`🎉 Toplam ${totalCopied} kayıt kopyalandı!`);
    console.log('════════════════════════════════════════');

  } catch (error) {
    console.error('💥 Kritik hata:', error.message);
  } finally {
    if (mysqlConn) await mysqlConn.end();
    if (pgClient) await pgClient.end();
    console.log('');
    console.log('🔌 Bağlantılar kapatıldı.');
  }
}

// MAMP çalışıyor mu kontrol et
async function checkMySQL() {
  try {
    const conn = await mysql.createConnection(mysqlConfig);
    await conn.end();
    return true;
  } catch (error) {
    return false;
  }
}

async function main() {
  console.log('🔍 MAMP MySQL kontrol ediliyor...');
  const isRunning = await checkMySQL();
  
  if (!isRunning) {
    console.log('');
    console.log('❌ MAMP MySQL\'e bağlanılamıyor!');
    console.log('');
    console.log('Lütfen MAMP\'i başlatın:');
    console.log('  1. MAMP uygulamasını aç');
    console.log('  2. "Start Servers" butonuna tıkla');
    console.log('  3. Bu scripti tekrar çalıştır');
    console.log('');
    process.exit(1);
  }

  console.log('✅ MAMP MySQL çalışıyor!');
  console.log('');
  await copyData();
}

main();

