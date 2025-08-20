const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',         // e.g. 'root'
  password: 'root123', // e.g. '1234'
  database: 'hospital_system'          // change to your db name
});

db.connect((err) => {
  if(err){
    throw err;
  }else{
    console.log("✅ MySQL connected successfully");
  }
});

module.exports = db;