const mysql = require('mysql2/promise');

async function updateBlogTable() {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    port: 8889,
    user: 'root',
    password: 'root',
    database: 'ajans1_db'
  });

  try {
    console.log('📦 Blog tablosuna SEO alanları ekleniyor...');
    
    // SEO için yeni alanlar ekle
    const columns = [
      { name: 'meta_description', type: 'TEXT NULL' },
      { name: 'meta_keywords', type: 'TEXT NULL' },
      { name: 'focus_keyword', type: 'VARCHAR(255) NULL' },
      { name: 'reading_time', type: 'INT DEFAULT 0' },
      { name: 'view_count', type: 'INT DEFAULT 0' },
      { name: 'seo_score', type: 'INT DEFAULT 0' }
    ];

    for (const column of columns) {
      try {
        await connection.execute(`
          ALTER TABLE blog_posts ADD COLUMN ${column.name} ${column.type}
        `);
        console.log(`✅ ${column.name} eklendi`);
      } catch (error) {
        if (error.code === 'ER_DUP_FIELDNAME') {
          console.log(`⚠️  ${column.name} zaten mevcut`);
        } else {
          console.error(`❌ ${column.name} eklenirken hata:`, error.message);
        }
      }
    }

    console.log('✅ Blog tablosu güncellendi!');
    
  } catch (error) {
    console.error('❌ Hata:', error.message);
  } finally {
    await connection.end();
  }
}

updateBlogTable();


