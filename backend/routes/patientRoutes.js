const express = require('express');
const router = express.Router();
const verifyToken = require("../middleware/authMiddleware");
const patientController = require('../controllers/patientController');

// Protected route
router.get("/dashboard", verifyToken, patientController.getPatientDashboard);

// Register
router.post('/signup', patientController.registerPatient);

// Login
router.post('/login', patientController.loginPatient);

module.exports = router;