const mysql = require('mysql2/promise');

async function checkBlogTable() {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    port: 8889,
    user: 'root',
    password: 'root',
    database: 'ajans1_db'
  });

  try {
    const [columns] = await connection.execute('DESCRIBE blog_posts');
    console.log('✅ Blog tablosu mevcut:');
    console.log(JSON.stringify(columns, null, 2));
  } catch (error) {
    console.log('❌ Blog tablosu yok veya hata:', error.message);
  } finally {
    await connection.end();
  }
}

checkBlogTable();


