CREATE DATABASE IF NOT EXISTS ucode_web;

CREATE USER IF NOT EXISTS 'mshkolnyk'@'localhost' IDENTIFIED BY 'securepass';

GRANT ALL PRIVILEGES ON ucode_web.* TO 'mshkolnyk'@'localhost';

FLUSH PRIVILEGES;