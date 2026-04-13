const fs = require('fs');
const path = require('path');

function filterInput(data) {
  return data.trim().replace(/[<>'"&]/g, '');
}

function detectSQLInjection(input) {
  const patterns = /SELECT|UNION|OR|--|#|DROP|INSERT|UPDATE/i;
  return patterns.test(input);
}

function logAttack(message, ip) {
  const logPath = path.join(__dirname, 'logs', 'ids_log.txt');
  const timestamp = new Date().toISOString();
  const logEntry = `[${timestamp}] IP: ${ip} - ${message}\n`;
  fs.appendFileSync(logPath, logEntry);
}

module.exports = {
  filterInput,
  detectSQLInjection,
  logAttack
};