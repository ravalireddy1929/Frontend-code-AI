const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    email: { type: String, unique: true, required: true, lowercase: true, index: true },
    passwordHash: { type: String, required: true },
    avatarUrl: { type: String },
    resumeUrl: { type: String },
    resumeData: {
      name: String,
      phone: String,
      email: String,
      education: [{
        degree: String,
        institution: String,
        year: String,
        gpa: String
      }],
      certifications: [String],
      skills: [String],
      portfolio: String,
      experience: [{
        title: String,
        company: String,
        duration: String,
        description: String
      }]
    },
    emailPreferences: {
      jobAlertsByLocation: { type: Boolean, default: false },
      jobAlertsByRole: { type: Boolean, default: false },
      marketingEmails: { type: Boolean, default: false },
      preferredLocations: [String],
      preferredRoles: [String]
    },
    subscription: {
      isPremium: { type: Boolean, default: false },
      planType: { type: String, enum: ['free', 'premium', 'enterprise'], default: 'free' },
      subscriptionId: String,
      currentPeriodEnd: Date,
      cancelAtPeriodEnd: { type: Boolean, default: false }
    },
    resumeImprovements: [{
      type: { type: String, enum: ['critical', 'urgent', 'optional'] },
      category: String,
      issue: String,
      recommendation: String,
      createdAt: { type: Date, default: Date.now }
    }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);


