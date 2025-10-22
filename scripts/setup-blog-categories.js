const mysql = require('mysql2/promise');

async function setupBlogCategories() {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    port: 8889,
    user: 'root',
    password: 'root',
    database: 'ajans1_db'
  });

  try {
    console.log('📚 Blog kategorileri ve etiketler oluşturuluyor...\n');

    // Kategoriler tablosu
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS blog_categories (
        id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
        name VARCHAR(100) NOT NULL,
        slug VARCHAR(100) NOT NULL UNIQUE,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ blog_categories tablosu oluşturuldu');

    // Etiketler tablosu
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS blog_tags (
        id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
        name VARCHAR(50) NOT NULL,
        slug VARCHAR(50) NOT NULL UNIQUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ blog_tags tablosu oluşturuldu');

    // Blog posts tablosuna category_id ekle
    try {
      await connection.execute(`ALTER TABLE blog_posts ADD COLUMN category_id VARCHAR(36)`);
      console.log('✅ category_id sütunu eklendi');
    } catch (error) {
      if (error.code === 'ER_DUP_FIELDNAME') {
        console.log('ℹ️  category_id sütunu zaten mevcut');
      } else {
        throw error;
      }
    }

    // Blog - Etiket ilişki tablosu
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS blog_post_tags (
        blog_post_id VARCHAR(36) NOT NULL,
        tag_id VARCHAR(36) NOT NULL,
        PRIMARY KEY (blog_post_id, tag_id),
        FOREIGN KEY (blog_post_id) REFERENCES blog_posts(id) ON DELETE CASCADE,
        FOREIGN KEY (tag_id) REFERENCES blog_tags(id) ON DELETE CASCADE
      )
    `);
    console.log('✅ blog_post_tags ilişki tablosu oluşturuldu');

    // Örnek kategoriler
    const categories = [
      { name: 'Web Tasarım', slug: 'web-tasarim', description: 'Web tasarım trendleri, UI/UX, responsive tasarım' },
      { name: 'Dijital Pazarlama', slug: 'dijital-pazarlama', description: 'SEO, sosyal medya, content marketing' },
      { name: 'E-Ticaret', slug: 'e-ticaret', description: 'Online satış, e-ticaret platformları, ödeme sistemleri' },
      { name: 'Yazılım', slug: 'yazilim', description: 'Programlama, framework\'ler, yazılım geliştirme' },
      { name: 'Kurumsal', slug: 'kurumsal', description: 'Kurumsal kimlik, marka, iş süreçleri' }
    ];

    for (const cat of categories) {
      try {
        await connection.execute(
          'INSERT INTO blog_categories (id, name, slug, description) VALUES (UUID(), ?, ?, ?)',
          [cat.name, cat.slug, cat.description]
        );
        console.log(`✅ Kategori eklendi: ${cat.name}`);
      } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
          console.log(`ℹ️  Kategori zaten mevcut: ${cat.name}`);
        } else {
          throw error;
        }
      }
    }

    // Örnek etiketler
    const tags = [
      'SEO', 'WordPress', 'React', 'UI/UX', 'Mobile', 
      'Performance', 'Security', 'Analytics', 'Social Media', 
      'Content', 'Design', 'Development', 'Marketing', 'E-Commerce'
    ];

    for (const tagName of tags) {
      try {
        const slug = tagName.toLowerCase().replace(/\//g, '-').replace(/\s+/g, '-');
        await connection.execute(
          'INSERT INTO blog_tags (id, name, slug) VALUES (UUID(), ?, ?)',
          [tagName, slug]
        );
        console.log(`✅ Etiket eklendi: ${tagName}`);
      } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
          console.log(`ℹ️  Etiket zaten mevcut: ${tagName}`);
        } else {
          throw error;
        }
      }
    }

    // Mevcut bloglara kategori ata
    const [categories_result] = await connection.execute('SELECT id, slug FROM blog_categories');
    const [posts] = await connection.execute('SELECT id, title FROM blog_posts');

    for (const post of posts) {
      const title = post.title.toLowerCase();
      let categoryId = null;

      if (title.includes('web') || title.includes('tasarım') || title.includes('ui')) {
        categoryId = categories_result.find(c => c.slug === 'web-tasarim')?.id;
      } else if (title.includes('pazarlama') || title.includes('seo') || title.includes('dijital')) {
        categoryId = categories_result.find(c => c.slug === 'dijital-pazarlama')?.id;
      } else if (title.includes('ticaret') || title.includes('e-commerce')) {
        categoryId = categories_result.find(c => c.slug === 'e-ticaret')?.id;
      } else if (title.includes('yazılım') || title.includes('kod') || title.includes('programming')) {
        categoryId = categories_result.find(c => c.slug === 'yazilim')?.id;
      } else {
        categoryId = categories_result.find(c => c.slug === 'kurumsal')?.id;
      }

      if (categoryId) {
        await connection.execute('UPDATE blog_posts SET category_id = ? WHERE id = ?', [categoryId, post.id]);
      }
    }

    console.log('\n✅ Mevcut bloglar kategorilere atandı');

    // İndeksler
    try {
      await connection.execute('CREATE INDEX idx_blog_category ON blog_posts(category_id)');
      await connection.execute('CREATE INDEX idx_blog_tags_blog ON blog_post_tags(blog_post_id)');
      await connection.execute('CREATE INDEX idx_blog_tags_tag ON blog_post_tags(tag_id)');
      console.log('✅ İndeksler oluşturuldu');
    } catch (error) {
      if (error.code === 'ER_DUP_KEYNAME') {
        console.log('ℹ️  İndeksler zaten mevcut');
      }
    }

    console.log('\n✨ Blog kategorileri ve etiketler hazır!');

  } catch (error) {
    console.error('❌ Hata:', error.message);
    throw error;
  } finally {
    await connection.end();
  }
}

setupBlogCategories()
  .then(() => process.exit(0))
  .catch(() => process.exit(1));


