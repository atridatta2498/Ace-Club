const jwt = require("jsonwebtoken");
require("dotenv").config();

// 🔐 VERIFY JWT TOKEN
const verifyToken = (req, res, next) => {
  console.log("🔍 All request headers:", req.headers);
  
  const authHeader = req.headers.authorization;
  console.log("🔍 Authorization header raw:", authHeader);
  
  const token = authHeader?.split(" ")[1];
  console.log("🔍 Extracted token:", token);

  if (!token) {
    console.error("❌ No token in Authorization header:", authHeader);
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("✅ Token verified:", decoded);
    req.admin = decoded;
    next();
  } catch (err) {
    console.error("❌ Token verification failed:", err.message);
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

module.exports = { verifyToken };
