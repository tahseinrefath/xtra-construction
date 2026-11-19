-- XTRA Construction database schema (MySQL 5.7+ / 8.x / MariaDB)
-- Run:  mysql -u root -p < database/schema.sql

CREATE DATABASE IF NOT EXISTS xtra_construction
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE xtra_construction;

-- Messages sent from the "Contact us now" form
CREATE TABLE IF NOT EXISTS contact_messages (
    id          INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(120)  NOT NULL,
    email       VARCHAR(160)  NOT NULL,
    subject     VARCHAR(200)  DEFAULT NULL,
    department  VARCHAR(80)   DEFAULT NULL,
    message     TEXT          NOT NULL,
    created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Requests sent from the "Request a free and fair quote" form
CREATE TABLE IF NOT EXISTS quote_requests (
    id          INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(120)  NOT NULL,
    email       VARCHAR(160)  NOT NULL,
    subject     VARCHAR(200)  DEFAULT NULL,
    department  VARCHAR(80)   DEFAULT NULL,
    message     TEXT          NOT NULL,
    created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
