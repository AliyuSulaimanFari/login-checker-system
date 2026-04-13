const express = require('express');
const db = require('./db');
const bcrypt = require('bcrypt');
const ids = require('./ids');
const router = express.Router();

// SECURE: Input validation, prepared statements, bcrypt
router.post('/register', async (req, res) => {
  const { username, password, role } = req.body;
  const filteredUsername = ids.filterInput(username);
  const filteredPassword = ids.filterInput(password);
  const filteredRole = ids.filterInput(role);

  if (ids.detectSQLInjection(filteredUsername) || ids.detectSQLInjection(filteredPassword) || ids.detectSQLInjection(filteredRole)) {
    ids.logAttack(`SQL Injection attempt in register: ${JSON.stringify(req.body)}`, req.ip);
    return res.status(400).json({ message: 'Attack detected' });
  }

  try {
    const hashedPassword = await bcrypt.hash(filteredPassword, 10);
    const [result] = await db.execute('INSERT INTO users (username, password, role) VALUES (?, ?, ?)', [filteredUsername, hashedPassword, filteredRole]);
    res.json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error registering user' });
  }
});

router.post('/login/admin', async (req, res) => {
  const { username, password } = req.body;
  const filteredUsername = ids.filterInput(username);
  const filteredPassword = ids.filterInput(password);

  if (ids.detectSQLInjection(filteredUsername) || ids.detectSQLInjection(filteredPassword)) {
    ids.logAttack(`SQL Injection attempt in admin login: ${JSON.stringify(req.body)}`, req.ip);
    return res.status(400).json({ message: 'Attack detected' });
  }

  try {
    const [rows] = await db.execute('SELECT * FROM users WHERE username = ? AND role = ?', [filteredUsername, 'admin']);
    if (rows.length > 0) {
      const user = rows[0];
      // For mock database: check if password is hashed or plain
      let isValid = false;
      if (user.isHashed || user.password.startsWith('$2b$')) {
        // Password is hashed, use bcrypt
        try {
          isValid = await bcrypt.compare(filteredPassword, user.password);
        } catch (e) {
          // If bcrypt fails, try plain comparison for demo purposes
          isValid = user.password === filteredPassword;
        }
      } else {
        // Plain text password (for demo default users)
        isValid = user.password === filteredPassword;
      }

      if (isValid) {
        res.json({ id: user.id, username: user.username, role: user.role });
      } else {
        res.status(401).json({ message: 'Invalid credentials' });
      }
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Error logging in' });
  }
});

router.post('/login/staff', async (req, res) => {
  const { username, password } = req.body;
  const filteredUsername = ids.filterInput(username);
  const filteredPassword = ids.filterInput(password);

  if (ids.detectSQLInjection(filteredUsername) || ids.detectSQLInjection(filteredPassword)) {
    ids.logAttack(`SQL Injection attempt in staff login: ${JSON.stringify(req.body)}`, req.ip);
    return res.status(400).json({ message: 'Attack detected' });
  }

  try {
    const [rows] = await db.execute('SELECT * FROM users WHERE username = ? AND role = ?', [filteredUsername, 'staff']);
    if (rows.length > 0) {
      const user = rows[0];
      // For mock database: check if password is hashed or plain
      let isValid = false;
      if (user.isHashed || user.password.startsWith('$2b$')) {
        // Password is hashed, use bcrypt
        try {
          isValid = await bcrypt.compare(filteredPassword, user.password);
        } catch (e) {
          // If bcrypt fails, try plain comparison for demo purposes
          isValid = user.password === filteredPassword;
        }
      } else {
        // Plain text password (for demo default users)
        isValid = user.password === filteredPassword;
      }

      if (isValid) {
        res.json({ id: user.id, username: user.username, role: user.role });
      } else {
        res.status(401).json({ message: 'Invalid credentials' });
      }
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Error logging in' });
  }
});

router.get('/users', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT id, username, role FROM users');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching users' });
  }
});

module.exports = router;