const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema(
  {
    // Feature Controls
    features: {
      signupEnabled: { type: Boolean, default: true },
      loginEnabled: { type: Boolean, default: true },
      profileEnabled: { type: Boolean, default: true },
      searchEnabled: { type: Boolean, default: true },
      wishlistEnabled: { type: Boolean, default: true },
    },

    // Content Display
    content: {
      homeTitle: { type: String, default: "Welcome to worldToyCenter" },
      homeMessage: { type: String, default: "Welcome to our toy store" },
      maintenanceMode: { type: Boolean, default: false },
      maintenanceMessage: { type: String, default: "Site is under maintenance" },
    },

    // User Access Control
    userAccess: {
      allowNewSignups: { type: Boolean, default: true },
      requireEmailVerification: { type: Boolean, default: false },
      minPasswordLength: { type: Number, default: 6 },
    },

    // Admin Notes
    notes: { type: String, default: "" },

    // Last Updated
    updatedBy: { type: String, default: "system" },
    updatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Settings", settingsSchema);
