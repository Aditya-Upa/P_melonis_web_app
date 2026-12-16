const mysql = require('mysql2');

// Connection details come from the environment (for example a .env.local file,
// which Next.js loads automatically). Never commit real credentials here.
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'Pmelonis_database',
});

module.exports = pool;
