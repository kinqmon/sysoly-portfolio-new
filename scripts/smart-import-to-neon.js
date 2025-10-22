const fs = require('fs');
const path = require('path');
const { Client } = require('pg');

const DATABASE_URL = 'postgresql://neondb_owner:npg_HkAZ7bCmL3Pl@ep-steep-butterfly-adba2scv-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require';

async function smartImport() {
  const client = new Client({
    connectionString: DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    console.log('🔌 Neon DB\'ye bağlanıyor...');
    await client.connect();
    console.log('✅ Bağlantı başarılı!');

    // Önce tüm tabloları drop et
    console.log('🗑️  Mevcut tabloları temizliyor...');
    const dropResult = await client.query(`
      SELECT tablename FROM pg_tables 
      WHERE schemaname = 'public'
    `);
    
    for (const row of dropResult.rows) {
      try {
        await client.query(`DROP TABLE IF EXISTS "${row.tablename}" CASCADE`);
        console.log(`   ✓ ${row.tablename} silindi`);
      } catch (err) {
        console.log(`   ⚠ ${row.tablename} silinemedi: ${err.message}`);
      }
    }

    const sqlPath = path.join(__dirname, '..', 'ajans1_db_postgresql.sql');
    console.log('📖 SQL dosyası okunuyor...');
    let sql = fs.readFileSync(sqlPath, 'utf8');

    // Daha agresif temizleme
    console.log('🧹 SQL temizleniyor...');
    
    // 1. Tüm yorumları kaldır
    sql = sql.replace(/--[^\n]*/g, '');
    
    // 2. COLLATE komutlarını kaldır
    sql = sql.replace(/COLLATE\s+[\w\d_"]+/gi, '');
    
    // 3. LOCK TABLES kaldır
    sql = sql.replace(/LOCK TABLES[^;]+;/gi, '');
    sql = sql.replace(/UNLOCK TABLES;/gi, '');
    
    // 4. CREATE TABLE ve INSERT'leri ayır
    const createTableRegex = /CREATE TABLE[^;]+;/gi;
    const insertRegex = /INSERT INTO[^;]+;/gi;
    
    const createStatements = sql.match(createTableRegex) || [];
    const insertStatements = sql.match(insertRegex) || [];

    console.log(`📊 ${createStatements.length} CREATE TABLE bulundu`);
    console.log(`📊 ${insertStatements.length} INSERT bulundu`);
    
    // Önce CREATE TABLE'ları çalıştır
    console.log('');
    console.log('🏗️  Tablolar oluşturuluyor...');
    let createSuccess = 0;
    
    for (const statement of createStatements) {
      try {
        await client.query(statement);
        const tableName = statement.match(/CREATE TABLE\s+"?(\w+)"?/i)?.[1];
        console.log(`   ✅ ${tableName} oluşturuldu`);
        createSuccess++;
      } catch (error) {
        const tableName = statement.match(/CREATE TABLE\s+"?(\w+)"?/i)?.[1];
        console.log(`   ❌ ${tableName}: ${error.message.substring(0, 80)}`);
      }
    }

    console.log('');
    console.log('📝 Veriler ekleniyor...');
    let insertSuccess = 0;
    let insertError = 0;
    
    for (let i = 0; i < insertStatements.length; i++) {
      const statement = insertStatements[i];
      
      try {
        await client.query(statement);
        insertSuccess++;
        
        if (insertSuccess % 50 === 0) {
          console.log(`   ✓ ${insertSuccess}/${insertStatements.length} veri eklendi...`);
        }
      } catch (error) {
        insertError++;
        
        // Sadece ilk 5 hatayı göster
        if (insertError <= 5) {
          const tableName = statement.match(/INSERT INTO\s+"?(\w+)"?/i)?.[1];
          console.log(`   ⚠ ${tableName}: ${error.message.substring(0, 60)}`);
        }
      }
    }

    console.log('');
    console.log('════════════════════════════════════════');
    console.log('📊 İMPORT ÖZETİ:');
    console.log('════════════════════════════════════════');
    console.log(`   🏗️  Tablolar: ${createSuccess}/${createStatements.length} başarılı`);
    console.log(`   📝 Veriler: ${insertSuccess}/${insertStatements.length} başarılı`);
    
    if (insertError > 0) {
      console.log(`   ⚠️  ${insertError} veri eklenemedi (muhtemelen özel karakterler)`);
    }
    
    console.log('');
    
    if (createSuccess > 0) {
      console.log('🎉 Veritabanı başarıyla Neon DB\'ye aktarıldı!');
      console.log('');
      console.log('🔗 Neon Dashboard: https://console.neon.tech');
      console.log('📊 Tablolarınızı kontrol edebilirsiniz.');
    } else {
      console.log('❌ Tablolar oluşturulamadı. Lütfen SQL dosyasını kontrol edin.');
    }

  } catch (error) {
    console.error('💥 Kritik hata:', error.message);
    process.exit(1);
  } finally {
    await client.end();
    console.log('');
    console.log('🔌 Bağlantı kapatıldı.');
  }
}

smartImport();

