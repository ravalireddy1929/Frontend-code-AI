const mongoose = require("mongoose");

const employerProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true, unique: true },
    companyName: { type: String, trim: true },
    website: { type: String, trim: true },
    jobTitle: { type: String, trim: true },
    about: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("EmployerProfile", employerProfileSchema);


