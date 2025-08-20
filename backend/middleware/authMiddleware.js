const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    console.log("🚫 No token found");
    return res.redirect("/login"); // default redirect for unauthenticated users (can be adjusted if needed)
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    if (decoded.role === "staff") {
      console.log("✅ Staff verified");
    } else if (decoded.role === "patient") {
      console.log("✅ Patient verified");
    } else {
      console.log("🚫 Unknown role");
      res.clearCookie("token");
      return res.redirect("/login"); // fallback for unknown roles
    }

    next();
  } catch (err) {
    console.error("❌ JWT error:", err.message);
    res.clearCookie("token");

    // Redirect to appropriate login based on what we *can* infer
    const isStaffPath = req.originalUrl.startsWith("/doctor") || req.originalUrl.startsWith("/nurse") || req.originalUrl.startsWith("/admin");
    
    if (isStaffPath) {
      return res.redirect("/staffLogin");
    }

    return res.redirect("/login"); // default patient login
  }
};

module.exports = verifyToken;
