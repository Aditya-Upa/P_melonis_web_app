//import from the sres database
//fetch list of organisms from the database

import pool from './database';

pool.getConnection((err) => {
  if (err) {
    console.error('Error connecting to MySQL database: ', err);
    return;
  }
  console.log('Connected to MySQL database');
});

// Only these tables may be read through this endpoint. The table name is put
// into the SQL text, so it must never come straight from the request.
const ALLOWED_TABLES = new Set(['organism']);

export default (req, res) => {
  const { table } = req.query;
  if (!ALLOWED_TABLES.has(table)) {
    res.status(400).json({ message: 'Unknown table' });
    return;
  }
  pool.query(`SELECT * FROM \`${table}\``, (error, results, fields) => {
    if (error) {
      console.error('Error querying MySQL database: ', error);
      res.status(500).json({ message: 'Internal server error', error });
      return;
    }
    res.status(200).json(results);
  });
};