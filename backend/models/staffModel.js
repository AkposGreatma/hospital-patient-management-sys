const db = require('../db');
const bcrypt = require('bcrypt');

// Register new staff
exports.registerStaff = async (staffData, callback) => {
  const {
    fullname,
    staffid,
    email,
    phone,
    role,
    password
  } = staffData;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = `
      INSERT INTO staffs 
      (fullname, staffid, email, phone, role, password)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [fullname, staffid, email, phone, role, hashedPassword],
      (err, result) => {
        if (err) return callback(err);
        return callback(null, result);
      }
    );
  } catch (error) {
    callback(error);
  }
};

// Login staff (by email or staffid)
exports.loginStaff = (identifier, callback) => {
  const sql = `SELECT * FROM staffs WHERE email = ? OR staffid = ?`;

  db.query(sql, [identifier, identifier], (err, results) => {
    if (err) return callback(err);
    if (results.length === 0) return callback(null, null); // No match
    return callback(null, results[0]);
  });
};