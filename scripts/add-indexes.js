const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function addIndexes() {
  console.log('🔧 MySQL Indexleri ekleniyor...\n');
  
  let connection;
  
  try {
    // MAMP MySQL connection (default ayarlar)
    connection = await mysql.createConnection({
      host: 'localhost',
      port: 8889,
      user: 'root',
      password: 'root',
      database: 'ajans1_db'
    });

    console.log('✅ MySQL bağlantısı kuruldu\n');

    // SQL dosyasını oku
    const sqlFile = path.join(__dirname, 'mysql', '019_add_performance_indexes.sql');
    const sql = fs.readFileSync(sqlFile, 'utf8');
    
    // Her statement'ı ayır ve çalıştır
    const statements = sql
      .split(';')
      .map(s => s.trim())
      .filter(s => s && !s.startsWith('--'));
    
    let successCount = 0;
    let skipCount = 0;
    let errorCount = 0;

    for (const statement of statements) {
      if (!statement) continue;
      
      try {
        await connection.execute(statement);
        console.log('✅', statement.substring(0, 60) + '...');
        successCount++;
      } catch (error) {
        // Index zaten varsa hata vermeyiz
        if (error.code === 'ER_DUP_KEYNAME') {
          console.log('ℹ️  Index zaten var:', statement.substring(0, 50) + '...');
          skipCount++;
        } else {
          console.error('❌ Hata:', error.message);
          console.error('   Statement:', statement.substring(0, 60) + '...');
          errorCount++;
        }
      }
    }
    
    console.log('\n' + '='.repeat(60));
    console.log('📊 Sonuç:');
    console.log(`   ✅ Başarılı: ${successCount}`);
    console.log(`   ℹ️  Zaten var: ${skipCount}`);
    console.log(`   ❌ Hata: ${errorCount}`);
    console.log('='.repeat(60) + '\n');
    
    if (errorCount === 0) {
      console.log('🎉 Tüm indexler başarıyla eklendi!\n');
      console.log('⚡ Artık sistem ÇOK HIZLI olacak!\n');
      console.log('🔄 Server\'ı yeniden başlatmayı unutmayın:');
      console.log('   lsof -ti:3002 | xargs kill -9 2>/dev/null');
      console.log('   rm -rf .next');
      console.log('   npm run dev\n');
    }
    
  } catch (error) {
    console.error('\n❌ Kritik Hata:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.error('\n⚠️  MySQL bağlantısı kurulamadı!');
      console.error('   MAMP\'ın çalıştığından emin olun.');
      console.error('   Veritabanı ayarlarını kontrol edin (.env.local):\n');
      console.error('   DB_HOST=localhost');
      console.error('   DB_PORT=8889');
      console.error('   DB_USER=root');
      console.error('   DB_PASSWORD=root');
      console.error('   DB_NAME=ajans1_db\n');
    }
    
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
      console.log('🔌 MySQL bağlantısı kapatıldı');
    }
  }
}

addIndexes().catch(console.error);

