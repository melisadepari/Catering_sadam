-- =========================================
-- DATABASE SADAMÉ CATERING (MySQL / MariaDB)
-- Impor lewat phpMyAdmin > tab "Import"
-- =========================================

CREATE DATABASE IF NOT EXISTS sadame_catering
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE sadame_catering;

SET NAMES utf8mb4;

-- 1. MENU
CREATE TABLE menus (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  category    VARCHAR(50)  NOT NULL,
  price       INT UNSIGNED NOT NULL,
  description TEXT,
  image       VARCHAR(500),
  is_favorite TINYINT(1)   NOT NULL DEFAULT 0
) ENGINE=InnoDB;

-- 2. PAKET CATERING
CREATE TABLE packages (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100) NOT NULL UNIQUE,
  label       VARCHAR(50),
  price       INT UNSIGNED NOT NULL,
  description TEXT,
  is_featured TINYINT(1)   NOT NULL DEFAULT 0
) ENGINE=InnoDB;

-- 3. ISI PAKET
CREATE TABLE package_features (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  package_id INT UNSIGNED NOT NULL,
  feature    VARCHAR(150) NOT NULL,
  FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. PESANAN
CREATE TABLE orders (
  id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_number   VARCHAR(30)  NOT NULL UNIQUE,   -- contoh: SDM-1764681900000
  customer_name  VARCHAR(100) NOT NULL,
  customer_phone VARCHAR(20)  NOT NULL,
  order_date     DATE         NOT NULL,          -- tanggal acara
  package_id     INT UNSIGNED NOT NULL,
  quantity       INT UNSIGNED NOT NULL,
  unit_price     INT UNSIGNED NOT NULL,          -- harga saat dipesan
  total_price    BIGINT UNSIGNED NOT NULL,
  address        TEXT         NOT NULL,
  notes          TEXT,
  status         ENUM('Menunggu Konfirmasi','Diterima','Ditolak')
                 NOT NULL DEFAULT 'Menunggu Konfirmasi',
  created_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (package_id) REFERENCES packages(id),
  INDEX idx_status (status),
  INDEX idx_order_date (order_date)
) ENGINE=InnoDB;

-- 5. ADMIN
-- password_hash diisi hasil password_hash() PHP, jangan teks asli
CREATE TABLE admins (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username      VARCHAR(50)  NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- =========================================
-- DATA AWAL (sama dengan script.js)
-- =========================================

INSERT INTO menus (id, name, category, price, description, image, is_favorite) VALUES
(1,'Nasi Ayam Bumbu','Menu Favorit',25000,'Nasi putih dengan ayam berbumbu khas dan pelengkap pilihan.','https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',1),
(2,'Nasi Box Nusantara','Menu Favorit',30000,'Nasi box dengan hidangan khas Nusantara yang menggugah selera.','https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',1),
(3,'Risol Mayo','Menu Favorit',15000,'Risol renyah dengan isian mayo yang creamy.','https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',1),
(4,'Mie Ayam','Menu Favorit',18000,'Mie dengan topping ayam berbumbu dan pelengkap.','https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',1),
(5,'Nasi Kotak','Nasi Kotak',25000,'Paket nasi lengkap untuk rapat dan berbagai acara.','https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',0),
(6,'Rice Bowl','Rice Bowl',22000,'Sajian nasi praktis dengan lauk pilihan.','https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',0),
(7,'Aneka Cemilan','Cemilan',15000,'Pilihan camilan gurih dan manis untuk berbagai acara.','https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',0),
(8,'Tumpeng','Tumpeng',350000,'Hidangan nasi tumpeng untuk perayaan dan acara spesial.','https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',0),
(9,'Nasi Bungkus','Nasi Bungkus',15000,'Nasi dengan lauk dan pelengkap dalam kemasan praktis.','https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80',0),
(10,'Aneka Mie','Aneka Mie',18000,'Berbagai pilihan olahan mie dengan topping lezat.','https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',0),
(11,'Es Teh','Minuman',5000,'Minuman teh manis dingin yang menyegarkan.','https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80',0),
(12,'Temu Lawak','Minuman',8000,'Minuman herbal tradisional berbahan temu lawak.','https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80',0);

INSERT INTO packages (id, name, label, price, description, is_featured) VALUES
(1,'Paket Hemat','SIMPLE & PRAKTIS',25000,'Pilihan sederhana untuk kebutuhan acara kecil.',0),
(2,'Paket Premium','PALING POPULER',45000,'Pilihan lengkap untuk acara keluarga dan kantor.',1),
(3,'Paket Spesial','SPECIAL OCCASION',60000,'Pilihan istimewa untuk acara yang lebih spesial.',0);

INSERT INTO package_features (package_id, feature) VALUES
(1,'Nasi putih'),(1,'Satu lauk utama'),(1,'Sayuran'),(1,'Sambal dan kerupuk'),
(2,'Nasi putih'),(2,'Dua pilihan lauk'),(2,'Sayuran dan pelengkap'),(2,'Buah atau dessert'),
(3,'Nasi putih'),(3,'Dua lauk premium'),(3,'Sayuran pilihan'),(3,'Dessert dan pelengkap');
