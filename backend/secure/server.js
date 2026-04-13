const express = require('express');
const db = require('./db');
const routes = require('./routes');
const cors = require('cors');

const app = express();
app.set('trust proxy', 1);
app.use(cors());
app.use(express.json());

app.use('/', routes);

app.listen(3002, () => {
  console.log('Secure server running on port 3002');
});