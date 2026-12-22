// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

// import mysql from 'mysql';

// const pool = mysql.createPool({
//   // connectionLimit: 10,
//   host: '10.0.0.230',
//   user: 'testadmin',
//   password: 'REDACTED',
//   database: 'oomycetes_cgl_dots',
// });

// export default function handler(req, res) {
//   const {id} = req.query;
//   const query = `SELECT name, gene_ID, description FROM gene WHERE gene_ID=${id}`;
//   pool.query(query, (error, results) => {
//     if (error) {
//       res.status(500).json({ error });
//     } else {
//       res.status(200).json({ data: results });
//     }
//   });
// }

//takes a list of gene ids and makes a single API call with this bulk
//basically gene details are fetched

import pool from "../database";

export default function handler(req, res) {
  const { id } = req.query;
  // Accept ?id=1&id=2 and ?id=1,2 (both worked before); values are bound, never spliced into SQL.
  const ids = (Array.isArray(id) ? id : [id])
    .flatMap((v) => String(v ?? '').split(','))
    .map((v) => v.trim())
    .filter(Boolean);
  if (ids.length === 0) return res.status(200).json({ data: [] });

  const query = `SELECT name, gene_ID, description FROM gene WHERE gene_ID IN (?)`;
  pool.query(query, [ids], (error, results) => {
    if (error) {
      res.status(500).json({ error });
    } else {
      res.status(200).json({ data: results });
    }
  });
}
