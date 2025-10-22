const fs = require('fs');
const path = require('path');

// MySQL dump'ını PostgreSQL formatına çevir
function convertMySQLToPostgreSQL(mysqlDump) {
  let postgresql = mysqlDump;

  // MySQL özel komutlarını kaldır
  postgresql = postgresql.replace(/\/\*!.*?\*\/;?/gs, '');
  postgresql = postgresql.replace(/SET .*?;/g, '');
  postgresql = postgresql.replace(/START TRANSACTION;/g, '');
  postgresql = postgresql.replace(/COMMIT;/g, '');
  
  // Backtick'leri çift tırnak ile değiştir
  postgresql = postgresql.replace(/`([^`]+)`/g, '"$1"');
  
  // UUID fonksiyonu
  postgresql = postgresql.replace(/DEFAULT \(uuid\(\)\)/gi, 'DEFAULT gen_random_uuid()');
  postgresql = postgresql.replace(/varchar\(36\)/gi, 'uuid');
  
  // Boolean dönüşümü
  postgresql = postgresql.replace(/tinyint\(1\)/gi, 'boolean');
  postgresql = postgresql.replace(/tinyint/gi, 'smallint');
  
  // Auto increment
  postgresql = postgresql.replace(/int(?:\(\d+\))?\s+(?:unsigned\s+)?NOT NULL AUTO_INCREMENT/gi, 'SERIAL PRIMARY KEY');
  postgresql = postgresql.replace(/bigint(?:\(\d+\))?\s+(?:unsigned\s+)?NOT NULL AUTO_INCREMENT/gi, 'BIGSERIAL PRIMARY KEY');
  
  // Timestamp ve Datetime dönüşümü
  postgresql = postgresql.replace(/timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP/gi, 
    'timestamp DEFAULT CURRENT_TIMESTAMP');
  postgresql = postgresql.replace(/timestamp NULL DEFAULT CURRENT_TIMESTAMP/gi, 
    'timestamp DEFAULT CURRENT_TIMESTAMP');
  postgresql = postgresql.replace(/datetime DEFAULT CURRENT_TIMESTAMP/gi, 
    'timestamp DEFAULT CURRENT_TIMESTAMP');
  postgresql = postgresql.replace(/datetime/gi, 'timestamp');
  
  // JSONB defaults - parantezli ve parantezsiz versiyonlar
  postgresql = postgresql.replace(/DEFAULT \(jsonb_array\(\)\)/gi, "DEFAULT '[]'::jsonb");
  postgresql = postgresql.replace(/DEFAULT jsonb_array\(\)/gi, "DEFAULT '[]'::jsonb");
  postgresql = postgresql.replace(/jsonb_array\(\)/gi, "'[]'::jsonb");
  
  // ENUM tipleri - VARCHAR'a çevir (basit çözüm)
  postgresql = postgresql.replace(/enum\([^)]+\)/gi, 'varchar(50)');
  
  // ENGINE ve CHARSET kaldır
  postgresql = postgresql.replace(/ENGINE=\w+/gi, '');
  postgresql = postgresql.replace(/DEFAULT CHARSET=\w+/gi, '');
  postgresql = postgresql.replace(/COLLATE=\w+/gi, '');
  postgresql = postgresql.replace(/CHARACTER SET \w+/gi, '');
  
  // TEXT ve LONGTEXT
  postgresql = postgresql.replace(/longtext/gi, 'text');
  postgresql = postgresql.replace(/mediumtext/gi, 'text');
  
  // INT boyut belirtimlerini kaldır
  postgresql = postgresql.replace(/int\(\d+\)/gi, 'integer');
  postgresql = postgresql.replace(/bigint\(\d+\)/gi, 'bigint');
  postgresql = postgresql.replace(/smallint\(\d+\)/gi, 'smallint');
  
  // UNSIGNED kaldır
  postgresql = postgresql.replace(/unsigned/gi, '');
  
  // JSON
  postgresql = postgresql.replace(/json/gi, 'jsonb');
  
  // DOUBLE -> DOUBLE PRECISION
  postgresql = postgresql.replace(/double/gi, 'double precision');
  
  // PRIMARY KEY düzelt
  postgresql = postgresql.replace(/PRIMARY KEY\s*\("(\w+)"\)/gi, 'PRIMARY KEY ($1)');
  postgresql = postgresql.replace(/UNIQUE KEY\s+"[\w\d_]+"\s*\(([^)]+)\)/gi, 'UNIQUE ($1)');
  postgresql = postgresql.replace(/KEY\s+"[\w\d_]+"\s*\(([^)]+)\)/gi, ''); // Normal KEY'leri kaldır (INDEX olarak eklenecek)
  
  // LOCK TABLES kaldır
  postgresql = postgresql.replace(/LOCK TABLES.*?UNLOCK TABLES;/gis, '');
  
  // Boş satırları ve gereksiz boşlukları temizle
  postgresql = postgresql.replace(/,\s*\)/g, ')');
  postgresql = postgresql.replace(/\)\s*;/g, ');');
  
  // Ardışık boşlukları temizle ama yeni satırları koru
  postgresql = postgresql.replace(/ +/g, ' ');
  
  // PostgreSQL başlangıç komutları ekle
  const header = `-- PostgreSQL Dump converted from MySQL
-- Database: ajans1_db
-- Converted at: ${new Date().toISOString()}

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm"; -- For text search

-- Set timezone
SET timezone = 'UTC';

`;

  return header + postgresql;
}

// Ana işlem
const mysqlDumpPath = path.join(__dirname, '..', 'ajans1_db.sql');
const postgresqlDumpPath = path.join(__dirname, '..', 'ajans1_db_postgresql.sql');

console.log('📖 MySQL dump okunuyor...');
const mysqlDump = fs.readFileSync(mysqlDumpPath, 'utf8');

console.log('🔄 PostgreSQL formatına dönüştürülüyor...');
const postgresqlDump = convertMySQLToPostgreSQL(mysqlDump);

console.log('💾 PostgreSQL dump kaydediliyor...');
fs.writeFileSync(postgresqlDumpPath, postgresqlDump, 'utf8');

console.log('✅ Dönüşüm tamamlandı!');
console.log(`📁 Dosya: ${postgresqlDumpPath}`);
console.log('');
console.log('🚀 Neon DB\'ye import etmek için:');
console.log('');
console.log('psql "$DATABASE_URL" -f ajans1_db_postgresql.sql');
console.log('');
console.log('veya pgAdmin/TablePlus kullanabilirsiniz.');

