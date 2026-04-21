const mysql = require('mysql2');
const pool = mysql.createPool({
    host: "10.0.0.238",
    user: "root",
    password: "REDACTED",
    database: "oomycetes_updated"
});
module.exports = pool;
