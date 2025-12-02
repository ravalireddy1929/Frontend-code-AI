const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const adminRoutes = require("./routes/admin");
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/user");
const employerProfileRoutes = require("./routes/employerProfile");
const aiChatRoutes = require("./routes/aiChat");
const resumeRoutes = require("./routes/resume");

dotenv.config();
const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:3000"],
    credentials: true,
  })
);

// Static for uploads
const path = require("path");
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// MongoDB
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/aionjobs";
mongoose
  .connect(MONGO_URI, { dbName: process.env.MONGO_DB || "aionjobs" })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err.message));

// Routes
app.use("/admin", adminRoutes);
app.use("/auth", authRoutes);
app.use("/user", userRoutes);
app.use("/employer", employerProfileRoutes);
app.use("/ai", aiChatRoutes);
app.use("/resume", resumeRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
