# Login Checker System

A comprehensive cybersecurity demonstration application showcasing SQL Injection vulnerabilities and secure coding practices.

## Overview

This application demonstrates:
- SQL Injection attack vectors
- Secure database practices
- Intrusion Detection System (IDS) implementation
- Password security with bcrypt
- Input validation and sanitization

## Features

### Two Backend Versions
1. **Vulnerable Version** (Port 3001): Intentionally insecure for demonstration
2. **Secure Version** (Port 3002): Production-ready with security measures

### Frontend
- React-based user interface
- Version selection (Vulnerable/Secure)
- User registration and authentication
- Admin dashboard with user management

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

### Database Setup
1. Start MySQL server
2. Create database:
```sql
CREATE DATABASE login_checker;
USE login_checker;
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100),
    password VARCHAR(255),
    role ENUM('admin', 'staff')
);
```

### Installation
1. Clone or download the project
2. Install frontend dependencies:
```bash
cd frontend
npm install
```
3. Install backend dependencies:
```bash
cd ../backend/vulnerable
npm install

cd ../secure
npm install
```

### Running the Application
1. Start the vulnerable backend:
```bash
cd backend/vulnerable
node server.js
```
2. Start the secure backend:
```bash
cd backend/secure
node server.js
```
3. Start the frontend:
```bash
cd frontend
npm run start
```

Alternatively, start both backends together from the backend root:
```bash
cd backend
./start-all.sh
```

Or simply run:
```bash
cd backend
npm start
```

### Access the Application
- Frontend: http://localhost:3000
- Vulnerable Backend: http://localhost:3001
- Secure Backend: http://localhost:3002

### Using Both Modes
- Open the frontend and select either `Vulnerable` or `Secure` on the home page.
- The selected mode is saved in `localStorage` and used by register/login flows.
- Ensure both backend servers are running if you want to switch between modes without restarting the app.

## Testing SQL Injection

### Vulnerable Version
1. Register an admin user
2. Login with: `username: admin' --`, `password: anything`
3. Observe successful bypass

### Secure Version
1. Attempt the same injection
2. Observe attack detection and logging

## Security Features

### Secure Version Includes:
- Prepared statements (mysql2)
- Password hashing (bcrypt)
- Input validation and sanitization
- SQL Injection detection
- Attack logging with timestamps and IP addresses

## Project Structure
```
login-checker/
├── frontend/          # React application
├── backend/
│   ├── vulnerable/    # Insecure backend
│   └── secure/        # Secure backend with IDS
└── README.md
```

## Educational Purpose

This project is designed for cybersecurity education and SIWES reports. It demonstrates real-world vulnerabilities and best practices for secure web development.

## Warning

The vulnerable version contains intentional security flaws. Never deploy it in production or expose it to untrusted networks.