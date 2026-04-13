-- Login Checker System Database Setup
-- Run this SQL file in MySQL to set up the database

CREATE DATABASE IF NOT EXISTS login_checker;

USE login_checker;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'staff') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Optional: Insert test data (plain text for vulnerable version demo)
-- WARNING: These are for testing only with the VULNERABLE version
-- INSERT INTO users (username, password, role) VALUES 
-- ('admin', 'admin123', 'admin'),
-- ('staff1', 'staff123', 'staff');

-- Display table structure
DESCRIBE users;