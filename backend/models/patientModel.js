const db = require('../db');

const registerPatient = (data, callback) => {
  const { fullname, matric, email, phone, gender, dob, password } = data;
  const query = `
    INSERT INTO patient (fullname, matric, email, phone, gender, dob, password)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  db.query(query, [fullname, matric, email, phone, gender, dob, password], callback);
};

const findPatientByMatric = (matric, callback) => {
  const sql = 'SELECT * FROM patient WHERE matric = ?';
  db.query(sql, [matric], (err, results) => {
    if (err) return callback(err);
    callback(null, results[0]);
  });
};

module.exports = {
  registerPatient,
  findPatientByMatric
};
