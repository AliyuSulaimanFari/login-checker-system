#!/bin/bash

# Database Setup Script for Login Checker System

echo "====================================="
echo "Login Checker System - Database Setup"
echo "====================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if mysql is installed
if ! command -v mysql &> /dev/null; then
    echo -e "${RED}MySQL is not installed. Please install MySQL Server first.${NC}"
    exit 1
fi

echo "Please enter MySQL root password (press Enter if no password):"
read -s MYSQL_PASSWORD

# Create database and table
if [ -z "$MYSQL_PASSWORD" ]; then
    mysql -u root << EOF
CREATE DATABASE IF NOT EXISTS login_checker;
USE login_checker;
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    role ENUM('admin', 'staff')
);
EOF
else
    mysql -u root -p"$MYSQL_PASSWORD" << EOF
CREATE DATABASE IF NOT EXISTS login_checker;
USE login_checker;
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    role ENUM('admin', 'staff')
);
EOF
fi

if [ $? -eq 0 ]; then
    echo -e "${GREEN}Database setup completed successfully!${NC}"
    echo "Database: login_checker"
    echo "Table: users"
else
    echo -e "${RED}Database setup failed. Make sure MySQL is running.${NC}"
    exit 1
fi