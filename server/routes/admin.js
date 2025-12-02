const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const router = express.Router();
const SECRET = process.env.JWT_SECRET || "supersecretkey";

// Dummy admin (email + hashed password)
const adminUser = {
  email: "admin@example.com",
  passwordHash: bcrypt.hashSync("admin123", 10),
};

// Admin login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (email !== adminUser.email)
    return res.status(401).json({ error: "Invalid email" });

  const validPassword = await bcrypt.compare(password, adminUser.passwordHash);
  if (!validPassword)
    return res.status(401).json({ error: "Invalid password" });

  // Create JWT with 5 min expiry
  const token = jwt.sign({ role: "admin", email }, SECRET, { expiresIn: "5m" });

  // Send JWT as HTTP-only cookie
  res.cookie("token", token, {
    httpOnly: true,
    secure: false, // set to true only in production with HTTPS
    sameSite: "Strict",
    maxAge: 5 * 60 * 1000, // 5 min
  });

  res.json({ message: "Login successful" });
});

// Middleware to verify admin
function verifyAdmin(req, res, next) {
  const token = req.cookies.token;
  if (!token) return res.status(403).json({ error: "Unauthorized" });

  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ error: "Session expired" });
    if (decoded.role !== "admin")
      return res.status(403).json({ error: "Access denied" });
    req.user = decoded;
    next();
  });
}

// Protected dashboard route
router.get("/dashboard", verifyAdmin, (req, res) => {
  res.json({ message: "Welcome Admin!", user: req.user });
});

// Logout
router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
});

module.exports = router;
