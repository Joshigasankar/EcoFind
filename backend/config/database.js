const mysql = require('mysql2');
require('dotenv').config();

// Create connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'ecofind_db',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Get promise-based pool
const promisePool = pool.promise();

// Test database connection
pool.getConnection((err, connection) => {
  if (err) {
    console.error('Error connecting to MySQL database:', err.message);
    console.log('\nPlease make sure:');
    console.log('1. MySQL server is running');
    console.log('2. Database is created (run the SQL file: backend/database/schema.sql)');
    console.log('3. Database credentials in .env file are correct\n');
  } else {
    console.log('✅ Connected to MySQL database successfully!');
    connection.release();
  }
});

module.exports = promisePool;

