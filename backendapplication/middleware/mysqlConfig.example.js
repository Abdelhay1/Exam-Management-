const mysql = require('mysql');

// Copy this file to mysqlConfig.js. Set the values as environment variables
// before starting the backend; do not commit mysqlConfig.js.
const connection = mysql.createConnection({
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'exam_management',
  port: Number(process.env.DB_PORT || 3306),
});

module.exports = connection;
