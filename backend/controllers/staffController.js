const staffModel = require('../models/staffModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Register new staff
exports.registerStaff = (req, res) => {
  const staffData = req.body;

  staffModel.registerStaff(staffData, (err, result) => {
    if (err) {
      console.error("Registration error:", err);
      return res.status(500).json({ message: 'Error registering staff' });
    }
    return res.status(201).json({ message: 'Staff registered successfully' });
  });
};

// Login staff (by staffID or email)
exports.loginStaff = (req, res) => {
  const { identifier, password } = req.body;
  console.log("LOGIN ATTEMPT:", { identifier });

  if (!identifier || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  staffModel.loginStaff(identifier, async (err, staff) => {
    if (err) {
      console.error("DB ERROR:", err);
      return res.status(500).json({ message: "Server error" });
    }

    if (!staff) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const match = await bcrypt.compare(password, staff.password);
    console.log("PASSWORD MATCH:", match);

    if (!match) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Sign JWT
    const token = jwt.sign(
      {
        id: staff.id,
        staffid: staff.staffid,
        fullname: staff.fullname,
        role: "staff"
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // Send cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // set to true in production with HTTPS
      maxAge: 24 * 60 * 60 * 1000,
    });

    // Response
    res.status(200).json({
      message: "Login successful",
      staff: {
        id: staff.id,
        staffid: staff.staffid,
        fullname: staff.fullname,
        role: staff.role,
      },
      redirectPath: "/doctorDashboard"
    });
  });
};

// Staff Dashboard - Protected route
exports.getStaffDashboard = (req, res) => {
  const user = req.user;

  if (!user || user.role !== 'staff') {
    return res.status(403).json({ message: "Unauthorized access" });
  }

  res.status(200).json({
    message: `Welcome to the dashboard, Dr. ${user.fullname}`,
    staffid: user.staffid,
    fullname: user.fullname,
    role: user.role
  });
};
