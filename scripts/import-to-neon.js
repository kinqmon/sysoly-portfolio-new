const fs = require('fs');
const path = require('path');
const { Client } = require('pg');

const DATABASE_URL = 'postgresql://neondb_owner:npg_HkAZ7bCmL3Pl@ep-steep-butterfly-adba2scv-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require';

async function importToNeon() {
  const client = new Client({
    connectionString: DATABASE_URL,
    ssl: {
      rejectUnauthorized: false
    }
  });

  try {
    console.log('🔌 Neon DB\'ye bağlanıyor...');
    await client.connect();
    console.log('✅ Bağlantı başarılı!');

    const sqlPath = path.join(__dirname, '..', 'ajans1_db_postgresql.sql');
    console.log('📖 SQL dosyası okunuyor...');
    const sql = fs.readFileSync(sqlPath, 'utf8');

    // SQL'i noktalı virgüllerle ayır ve her komutu ayrı ayrı çalıştır
    console.log('🚀 Import başlatılıyor...');
    
    // Yorumları ve boş satırları temizle
    const cleanedSql = sql
      .split('\n')
      .filter(line => {
        const trimmed = line.trim();
        return trimmed.length > 0 && !trimmed.startsWith('--');
      })
      .join('\n');
    
    // SQL'i satır satır işle
    const statements = cleanedSql
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i];
      
      if (!statement || statement.length < 5) continue;

      try {
        await client.query(statement);
        successCount++;
        
        if (successCount % 10 === 0) {
          console.log(`✓ ${successCount}/${statements.length} komut çalıştırıldı...`);
        }
      } catch (error) {
        errorCount++;
        console.error(`❌ Hata (${errorCount}): ${error.message.substring(0, 100)}`);
        
        // Kritik hatalarda dur
        if (error.message.includes('syntax error') && errorCount > 10) {
          console.error('⚠️  Çok fazla hata! İşlem durduruluyor...');
          break;
        }
      }
    }

    console.log('');
    console.log('📊 İmport Özeti:');
    console.log(`   ✅ Başarılı: ${successCount}`);
    console.log(`   ❌ Hatalı: ${errorCount}`);
    console.log('');
    
    if (errorCount === 0) {
      console.log('🎉 Tüm veriler başarıyla import edildi!');
    } else {
      console.log('⚠️  Bazı hatalar oluştu, ancak çoğu veri import edildi.');
    }

  } catch (error) {
    console.error('💥 Kritik hata:', error.message);
    process.exit(1);
  } finally {
    await client.end();
    console.log('🔌 Bağlantı kapatıldı.');
  }
}

importToNeon();

