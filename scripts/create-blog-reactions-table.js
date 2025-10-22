const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  port: 8889,
  user: 'root',
  password: 'root',
  database: 'ajans1_db',
});

async function createBlogReactionsTable() {
  try {
    console.log('Creating blog_reactions table...');
    
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS blog_reactions (
        id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
        blog_post_id VARCHAR(36) NOT NULL,
        reaction_type VARCHAR(20) NOT NULL,
        ip_address VARCHAR(50) DEFAULT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_blog_post_id (blog_post_id),
        INDEX idx_reaction_type (reaction_type),
        INDEX idx_created_at (created_at),
        FOREIGN KEY (blog_post_id) REFERENCES blog_posts(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
    `);
    
    console.log('✅ blog_reactions table created successfully!');
    
    // Check if table exists
    const [tables] = await pool.execute(`
      SHOW TABLES LIKE 'blog_reactions'
    `);
    
    if (Array.isArray(tables) && tables.length > 0) {
      console.log('✅ Table verified in database');
      
      // Show table structure
      const [columns] = await pool.execute(`
        DESCRIBE blog_reactions
      `);
      console.log('\nTable structure:');
      console.table(columns);
    }
    
  } catch (error) {
    console.error('❌ Error creating table:', error.message);
    throw error;
  } finally {
    await pool.end();
  }
}

createBlogReactionsTable()
  .then(() => process.exit(0))
  .catch(() => process.exit(1));

