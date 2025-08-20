const express = require('express');
const router = express.Router();
const verifyToken = require("../middleware/authMiddleware");
const staffController = require('../controllers/staffController');

// Protected dashboard route
router.get("/dashboard", verifyToken, staffController.getStaffDashboard);

// Route for staff registration
router.post('/register', staffController.registerStaff);

// Route for staff login (with email or staff ID)
router.post('/login', staffController.loginStaff);

module.exports = router;
