const path = require('path');
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const verifyToken = require('./middleware/authMiddleware');
require('dotenv').config();

const app = express();

// ✅ Middleware
app.use(cors({
  origin: 'http://localhost:5000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ✅ Logger
app.use((req, res, next) => {
  console.log(`➡️  [${req.method}] ${req.originalUrl}`);
  next();
});

// ✅ Static frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// ✅ Public routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'homepage.html'));
});
app.get('/signup', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'patientSignup.html'));
});
app.get('/staffSignup', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'staffSignup.html'));
});
app.get('/staffLogin', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'staffLogin.html'));
});
app.get('/patientLogin', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'patientLogin.html'));
});

// ✅ Protected dashboards
app.get('/patientDashboard', verifyToken, (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'patientDashboard.html'));
});
app.get('/doctorDashboard', verifyToken, (req, res) => {
  console.log("✅ Access granted to doctor:", req.user);
  res.sendFile(path.join(__dirname, '../frontend', 'doctorDashboard.html'));
});
app.get('/adminDashboard', verifyToken, (req, res) => {
  console.log("✅ Access granted to admin:", req.user);
  res.sendFile(path.join(__dirname, '../frontend', 'adminDashboard.html'));
});

// ✅ Logout route
app.get("/logout", (req, res) => {
  res.clearCookie("token");
  res.redirect("/staffLogin");
});

// ✅ API routes
try {
  const patientRoutes = require('./routes/patientRoutes');
  app.use('/api/patients', patientRoutes);
} catch (err) {
  console.error('❌ Error loading patientRoutes:', err.message);
}

try {
  const staffRoutes = require('./routes/staffRoutes');
  app.use('/api/staff', staffRoutes);
} catch (err) {
  console.error('❌ Error loading staffRoutes:', err.message);
}

// ✅ Catch-all 404
app.use((req, res) => {
  res.status(404).json({ error: 'Page or endpoint not found' });
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
