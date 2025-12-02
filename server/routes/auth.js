const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();
const SECRET = process.env.JWT_SECRET || "supersecretkey";

// Signup
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Email and password are required" });
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ error: "Email already in use" });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash });
    const token = jwt.sign({ userId: user._id }, SECRET, { expiresIn: "7d" });
    res.cookie("token", token, { httpOnly: true, sameSite: "Lax", secure: false, maxAge: 7*24*60*60*1000 });
    res.json({ message: "Signup successful", user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(401).json({ error: "Invalid credentials" });
    const token = jwt.sign({ userId: user._id }, SECRET, { expiresIn: "7d" });
    res.cookie("token", token, { httpOnly: true, sameSite: "Lax", secure: false, maxAge: 7*24*60*60*1000 });
    res.json({ message: "Login successful", user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Me
router.get("/me", async (req, res) => {
  try {
    const token = req.cookies?.token || (req.headers.authorization?.split(" ")[1]);
    if (!token) return res.status(401).json({ error: "Unauthorized" });
    const decoded = jwt.verify(token, SECRET);
    const user = await User.findById(decoded.userId).select("name email");
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ user });
  } catch (err) {
    res.status(401).json({ error: "Invalid or expired token" });
  }
});

// Logout
router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
});

module.exports = router;


