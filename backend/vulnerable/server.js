const express = require('express');
const db = require('./db');
const routes = require('./routes');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/', routes);

app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ message: 'Internal server error', error: err.message });
});

app.listen(3001, () => {
  console.log('Vulnerable server running on port 3001');
  console.log('MySQL Database: login_checker');
  console.log('Make sure MySQL is running and setup.sql has been executed');
});