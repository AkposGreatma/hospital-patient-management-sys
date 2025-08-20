const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const patientModel = require('../models/patientModel');

// Register Patient Controller
const registerPatient = (req, res) => {
  const { fullname, matric, email, phone, gender, dob, password } = req.body;

  if (!fullname || !matric || !email || !password) {
    return res.status(400).json({ error: 'Please fill in all required fields.' });
  }

  // Check if patient already exists
  patientModel.findPatientByMatric(matric, (err, existingPatient) => {
    if (err) {
      console.error('❌ Error checking patient:', err);
      return res.status(500).json({ error: 'Error checking existing patient.' });
    }

    if (existingPatient) {
      return res.status(409).json({ error: 'Patient with this matric or email already exists.' });
    }

    // Hash password
    bcrypt.hash(password, 10, (err, hashedPassword) => {
      if (err) {
        console.error('❌ Error hashing password:', err);
        return res.status(500).json({ error: 'Error hashing password.' });
      }

      const newPatient = {
        fullname,
        matric,
        email,
        phone,
        gender,
        dob,
        password: hashedPassword
      };

      patientModel.registerPatient(newPatient, (err, result) => {
        if (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Email already exists. Please log in or use another email.' });
          }
          console.error('❌ Patient registration failed:', err);
          return res.status(500).json({ error: 'Database error during registration.' });
        }

        return res.status(201).json({ message: '✅ Patient registered successfully!' });
      });
    });
  });
};

// Login Patient Controller
const loginPatient = (req, res) => {
  const { matric, password } = req.body;

  if (!matric || !password) {
    return res.status(400).json({ error: 'Both fields are required.' });
  }

  patientModel.findPatientByMatric(matric, (err, patient) => {
    if (err) {
      console.error('❌ Login DB error:', err);
      return res.status(500).json({ error: 'Database error during login.' });
    }

    if (!patient) {
      return res.status(404).json({ error: 'Patient not found.' });
    }

    bcrypt.compare(password, patient.password, (err, isMatch) => {
      if (err) {
        console.error('❌ Error comparing passwords:', err);
        return res.status(500).json({ error: 'Error comparing passwords.' });
      }

      if (!isMatch) {
        return res.status(401).json({ error: 'Invalid credentials.' });
      }

      const token = jwt.sign(
        {
          id: patient.id,
          fullname: patient.fullname,
          matric: patient.matric,
          role: 'patient'
        },
        process.env.JWT_SECRET,
        { expiresIn: '2h' }
      );

      return res.status(200).json({
        success: true,
        message: '✅ Login successful',
        name: patient.fullname,
        matric: patient.matric,
        token
      });
    });
  });
};

const getPatientDashboard = (req, res) => {
  if (req.staff) {
    res.json({ message: `Welcome Staff: ${req.staff.name}` });
  } else if (req.patient) {
    res.json({ message: `Welcome Patient: ${req.patient.name}` });
  } else {
    res.status(403).json({ message: "Unauthorized role." });
  }
};

module.exports = {
  registerPatient,
  loginPatient,
  getPatientDashboard
};
