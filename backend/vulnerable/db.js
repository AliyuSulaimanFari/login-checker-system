// MOCK DATABASE - No MySQL Required
// This is a simulated database for demonstration purposes

let users = [
  { id: 1, username: 'admin', password: 'admin123', role: 'admin', created_at: new Date() },
  { id: 2, username: 'staff1', password: 'staff123', role: 'staff', created_at: new Date() }
];

let nextId = 3;

// Mock database query function
const query = (sql, callback) => {
  // Small delay to simulate database query
  setTimeout(() => {
    try {
      if (sql.includes('INSERT INTO users')) {
        const match = sql.match(/VALUES \('([^']*)', '([^']*)', '([^']*)'\)/);
        if (match) {
          users.push({
            id: nextId++,
            username: match[1],
            password: match[2],
            role: match[3],
            created_at: new Date()
          });
          callback(null, { insertId: users[users.length - 1].id });
        } else {
          callback(new Error('Invalid insert'));
        }
      } else if (sql.includes('SELECT')) {
        let results = users;
        const usernameMatch = sql.match(/username\s*=\s*'([^']*)'/);
        const passwordMatch = sql.match(/password\s*=\s*'([^']*)'/);
        const roleMatch = sql.match(/role\s*=\s*'([^']*)'/);

        if (usernameMatch) {
          results = results.filter(u => u.username === usernameMatch[1]);
        }
        if (passwordMatch) {
          results = results.filter(u => u.password === passwordMatch[1]);
        }
        if (roleMatch) {
          results = results.filter(u => u.role === roleMatch[1]);
        }

        callback(null, results);
      } else {
        callback(null, users);
      }
    } catch (err) {
      callback(err);
    }
  }, 50);
};

module.exports = {
  query,
  getUsers: () => users,
  addUser: (username, password, role) => {
    users.push({ id: nextId++, username, password, role, created_at: new Date() });
  }
};