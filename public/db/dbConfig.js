const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'basil@0202tech!',
  // password: '',
  database: 'new_sms',
  // database: 'custom_new_sms',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Test the connection from the pool
function testConnection () {
  pool.getConnection((err, connection) => {
    if (err) {
      console.error(err);
    } else {
      // Perform database operations using the connection
      connection.query('SELECT * FROM schools', (err, results) => {
        if (err) {
          console.error(err);
        } else {
          console.log(results);
        }

        // Release the connection back to the pool
        connection.release();
      });
    }
  });
}

// testConnection();

module.exports = pool;