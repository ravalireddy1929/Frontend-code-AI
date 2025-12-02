const express = require("express");
const auth = require("../middleware/auth");
const EmployerProfile = require("../models/EmployerProfile");

const router = express.Router();

// Get employer profile for current user
router.get("/profile", auth, async (req, res) => {
  const profile = await EmployerProfile.findOne({ userId: req.userId });
  res.json({ profile: profile || null });
});

// Upsert employer profile for current user
router.put("/profile", auth, async (req, res) => {
  const { companyName, website, jobTitle, about } = req.body;
  const profile = await EmployerProfile.findOneAndUpdate(
    { userId: req.userId },
    { companyName, website, jobTitle, about, userId: req.userId },
    { new: true, upsert: true }
  );
  res.json({ profile });
});

module.exports = router;


