const fs = require('fs');
const path = require('path');

// MySQL SQL dosyasını oku
const mysqlSqlPath = path.join(__dirname, '..', 'ajans1_db.sql');
const sqliteSqlPath = path.join(__dirname, '..', 'ajans1_db_sqlite.sql');

if (!fs.existsSync(mysqlSqlPath)) {
  console.error('❌ ajans1_db.sql dosyası bulunamadı!');
  process.exit(1);
}

console.log('📖 MySQL SQL dosyası okunuyor...');
const mysqlContent = fs.readFileSync(mysqlSqlPath, 'utf8');

console.log('🔄 SQLite formatına çevriliyor...');

// MySQL'den SQLite'a çevirme
let sqliteContent = mysqlContent
  // Backtick'leri çift tırnak ile değiştir
  .replace(/`/g, '"')
  
  // AUTO_INCREMENT -> AUTOINCREMENT
  .replace(/AUTO_INCREMENT/g, 'AUTOINCREMENT')
  
  // INT(11) -> INTEGER
  .replace(/INT\(\d+\)/g, 'INTEGER')
  
  // VARCHAR(255) -> TEXT
  .replace(/VARCHAR\(\d+\)/g, 'TEXT')
  
  // TEXT -> TEXT (zaten uyumlu)
  .replace(/TEXT\(\d+\)/g, 'TEXT')
  
  // DATETIME -> TEXT
  .replace(/DATETIME/g, 'TEXT')
  
  // TIMESTAMP -> TEXT
  .replace(/TIMESTAMP/g, 'TEXT')
  
  // ENGINE=InnoDB kaldır
  .replace(/ENGINE=InnoDB/g, '')
  
  // DEFAULT CHARSET=utf8mb4 kaldır
  .replace(/DEFAULT CHARSET=utf8mb4/g, '')
  
  // COLLATE utf8mb4_unicode_ci kaldır
  .replace(/COLLATE utf8mb4_unicode_ci/g, '')
  
  // KEY tanımlarını kaldır (SQLite'da farklı)
  .replace(/KEY\s+`[^`]+`\s*\([^)]+\)/g, '')
  
  // UNIQUE KEY tanımlarını kaldır
  .replace(/UNIQUE KEY\s+`[^`]+`\s*\([^)]+\)/g, '')
  
  // PRIMARY KEY tanımlarını kaldır (CREATE TABLE içinde)
  .replace(/PRIMARY KEY\s*\([^)]+\)/g, '')
  
  // DEFAULT CURRENT_TIMESTAMP -> DEFAULT CURRENT_TIMESTAMP (zaten uyumlu)
  .replace(/DEFAULT CURRENT_TIMESTAMP/g, 'DEFAULT CURRENT_TIMESTAMP')
  
  // ON UPDATE CURRENT_TIMESTAMP kaldır
  .replace(/ON UPDATE CURRENT_TIMESTAMP/g, '')
  
  // SET NAMES utf8mb4 kaldır
  .replace(/SET NAMES utf8mb4;/g, '')
  
  // SET time_zone kaldır
  .replace(/SET time_zone = .+;/g, '')
  
  // /*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */; kaldır
  .replace(/\/\*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT \*\/;/g, '')
  .replace(/\/\*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS \*\/;/g, '')
  .replace(/\/\*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION \*\/;/g, '')
  .replace(/\/\*!40101 SET NAMES utf8 \*\/;/g, '')
  .replace(/\/\*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE \*\/;/g, '')
  .replace(/\/\*!40103 SET TIME_ZONE='\+00:00' \*\/;/g, '')
  .replace(/\/\*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 \*\/;/g, '')
  .replace(/\/\*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 \*\/;/g, '')
  .replace(/\/\*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' \*\/;/g, '')
  .replace(/\/\*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 \*\/;/g, '')
  .replace(/\/\*!40103 SET TIME_ZONE=@OLD_TIME_ZONE \*\/;/g, '')
  .replace(/\/\*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS \*\/;/g, '')
  .replace(/\/\*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS \*\/;/g, '')
  .replace(/\/\*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT \*\/;/g, '')
  .replace(/\/\*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS \*\/;/g, '')
  .replace(/\/\*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION \*\/;/g, '')
  .replace(/\/\*!40111 SET SQL_NOTES=@OLD_SQL_NOTES \*\/;/g, '')
  
  // Boş satırları temizle
  .replace(/\n\s*\n\s*\n/g, '\n\n')
  
  // Fazla virgülleri temizle
  .replace(/,\s*\)/g, ')')
  .replace(/,\s*;/g, ';');

// SQLite için başlık ekle
sqliteContent = `-- SQLite Database for Ajans1
-- Converted from MySQL
-- Generated: ${new Date().toISOString()}

PRAGMA foreign_keys = ON;
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;

${sqliteContent}`;

// SQLite dosyasını yaz
fs.writeFileSync(sqliteSqlPath, sqliteContent, 'utf8');

console.log('✅ SQLite dosyası oluşturuldu:', sqliteSqlPath);
console.log('📊 Dosya boyutu:', (fs.statSync(sqliteSqlPath).size / 1024 / 1024).toFixed(2), 'MB');
