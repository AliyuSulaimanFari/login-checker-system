const express = require('express');
const db = require('./db');
const router = express.Router();

// VULNERABLE: Raw SQL queries with string concatenation
router.post('/register', (req, res) => {
  const { username, password, role } = req.body;
  // VULNERABILITY: No input sanitization, plain text password
  const sql = `INSERT INTO users (username, password, role) VALUES ('${username}', '${password}', '${role}')`;
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ message: 'Error registering user' });
    res.json({ message: 'User registered successfully' });
  });
});

router.post('/login/admin', (req, res) => {
  const { username, password } = req.body;
  // VULNERABILITY: SQL Injection possible here
  const sql = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}' AND role = 'admin'`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: 'Error logging in' });
    if (results.length > 0) {
      res.json({ id: results[0].id, username: results[0].username, role: results[0].role });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  });
});

router.post('/login/staff', (req, res) => {
  const { username, password } = req.body;
  // VULNERABILITY: SQL Injection possible here
  const sql = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}' AND role = 'staff'`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: 'Error logging in' });
    if (results.length > 0) {
      res.json({ id: results[0].id, username: results[0].username, role: results[0].role });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  });
});

router.get('/users', (req, res) => {
  const sql = 'SELECT id, username, role FROM users';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: 'Error fetching users' });
    res.json(results);
  });
});

module.exports = router;