const bcrypt = require('bcrypt');

// MOCK DATABASE - No MySQL Required
// This is a simulated database for demonstration purposes

let users = [
  { 
    id: 1, 
    username: 'admin', 
    password: 'admin123', // Plain text for default users
    isHashed: false,
    role: 'admin', 
    created_at: new Date() 
  },
  { 
    id: 2, 
    username: 'staff1', 
    password: 'staff123', // Plain text for default users
    isHashed: false,
    role: 'staff', 
    created_at: new Date() 
  }
];

let nextId = 3;

// Mock promise-based database
const execute = async (sql, params = []) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        if (sql.includes('INSERT INTO users')) {
          const [username, hashedPassword, role] = params;
          users.push({
            id: nextId++,
            username,
            password: hashedPassword,
            isHashed: true,
            role,
            created_at: new Date()
          });
          resolve([{ insertId: users[users.length - 1].id }]);
        } else if (sql.includes('SELECT')) {
          let results = users;
          if (params.length > 0) {
            // Handle login queries: username AND role
            if (params.length >= 2) {
              results = users.filter(u => u.username === params[0] && u.role === params[1]);
            } else {
              results = users.filter(u => u.username === params[0]);
            }
          }
          resolve([results]);
        } else {
          resolve([users]);
        }
      } catch (err) {
        reject(err);
      }
    }, 50);
  });
};

module.exports = {
  execute,
  getConnection: async () => ({ release: () => {} })
};