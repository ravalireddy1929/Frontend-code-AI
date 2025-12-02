const path = require("path");
const fs = require("fs");
const express = require("express");
const multer = require("multer");
const auth = require("../middleware/auth");
const User = require("../models/User");

const router = express.Router();

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const base = path.basename(file.originalname, ext).replace(/[^a-z0-9-_]/gi, "_");
    cb(null, `${Date.now()}_${base}${ext}`);
  },
});

const upload = multer({ storage });

// Get current user profile
router.get("/me", auth, async (req, res) => {
  const user = await User.findById(req.userId).select("name email avatarUrl resumeUrl emailPreferences subscription resumeData resumeImprovements");
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json({ user });
});

// Update basic profile
router.put("/profile", auth, async (req, res) => {
  const { name } = req.body;
  const user = await User.findByIdAndUpdate(req.userId, { name }, { new: true }).select("name email avatarUrl resumeUrl");
  res.json({ user });
});

// Upload avatar (images only)
router.post("/avatar", auth, upload.single("avatar"), async (req, res) => {
  const allowed = [".png", ".jpg", ".jpeg", ".webp"];
  const ext = path.extname(req.file.originalname).toLowerCase();
  if (!allowed.includes(ext)) {
    fs.unlinkSync(req.file.path);
    return res.status(400).json({ error: "Invalid file type" });
  }
  const urlPath = `/uploads/${path.basename(req.file.path)}`;
  const user = await User.findByIdAndUpdate(req.userId, { avatarUrl: urlPath }, { new: true }).select("name email avatarUrl resumeUrl");
  res.json({ user });
});

// Upload resume (pdf/doc/docx only)
router.post("/resume", auth, upload.single("resume"), async (req, res) => {
  const allowed = [".pdf", ".doc", ".docx"];
  const ext = path.extname(req.file.originalname).toLowerCase();
  if (!allowed.includes(ext)) {
    fs.unlinkSync(req.file.path);
    return res.status(400).json({ error: "Invalid file type" });
  }
  const urlPath = `/uploads/${path.basename(req.file.path)}`;
  const user = await User.findByIdAndUpdate(req.userId, { resumeUrl: urlPath }, { new: true }).select("name email avatarUrl resumeUrl resumeData");
  res.json({ user });
});

// Update email preferences
router.put("/email-preferences", auth, async (req, res) => {
  const { jobAlertsByLocation, jobAlertsByRole, marketingEmails, preferredLocations, preferredRoles } = req.body;
  const user = await User.findByIdAndUpdate(
    req.userId,
    {
      emailPreferences: {
        jobAlertsByLocation: jobAlertsByLocation ?? false,
        jobAlertsByRole: jobAlertsByRole ?? false,
        marketingEmails: marketingEmails ?? false,
        preferredLocations: preferredLocations || [],
        preferredRoles: preferredRoles || []
      }
    },
    { new: true }
  ).select("emailPreferences");
  res.json({ emailPreferences: user.emailPreferences });
});

// Change password
router.put("/password", auth, async (req, res) => {
  const { currentPassword, newPassword, confirmPassword } = req.body;
  if (!currentPassword || !newPassword || !confirmPassword) {
    return res.status(400).json({ error: "All password fields are required" });
  }
  if (newPassword !== confirmPassword) {
    return res.status(400).json({ error: "New password and confirm password do not match" });
  }
  if (newPassword.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters" });
  }

  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ error: "User not found" });

  const bcrypt = require("bcrypt");
  const validPassword = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!validPassword) {
    return res.status(401).json({ error: "Current password is incorrect" });
  }

  const passwordHash = await bcrypt.hash(newPassword, 10);
  await User.findByIdAndUpdate(req.userId, { passwordHash });
  res.json({ message: "Password updated successfully" });
});

// Get billing/subscription info
router.get("/billing", auth, async (req, res) => {
  const user = await User.findById(req.userId).select("subscription email");
  res.json({ subscription: user?.subscription || { isPremium: false, planType: 'free' } });
});

// Update subscription
router.put("/billing", auth, async (req, res) => {
  const { planType, subscriptionId } = req.body;
  const user = await User.findByIdAndUpdate(
    req.userId,
    {
      "subscription.planType": planType || 'free',
      "subscription.isPremium": planType === 'premium' || planType === 'enterprise',
      "subscription.subscriptionId": subscriptionId || null,
      "subscription.currentPeriodEnd": planType === 'premium' || planType === 'enterprise' 
        ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) 
        : null
    },
    { new: true }
  ).select("subscription");
  res.json({ subscription: user.subscription });
});

module.exports = router;


