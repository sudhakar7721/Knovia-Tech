-- Run this file in MySQL Workbench using root (or another MySQL administrator).
-- Replace the example password below with your own strong password in BOTH places,
-- then use that exact password as DB_PASSWORD in backend/.env.
-- This provisions only the application database and a least-privilege app account.

CREATE DATABASE IF NOT EXISTS knovia_tech
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'knovia'@'localhost'
  IDENTIFIED BY 'REPLACE_WITH_A_NEW_STRONG_PASSWORD';

ALTER USER 'knovia'@'localhost'
  IDENTIFIED BY 'REPLACE_WITH_A_NEW_STRONG_PASSWORD';

GRANT ALL PRIVILEGES ON knovia_tech.* TO 'knovia'@'localhost';
