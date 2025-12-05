const mongoose = require("mongoose");

const userManagementSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    name: {
      type: String,
      required: true,
    },

    // Admin Controls
    isActive: {
      type: Boolean,
      default: true,
    },
    isBanned: {
      type: Boolean,
      default: false,
    },
    banReason: {
      type: String,
      default: "",
    },
    banDate: {
      type: Date,
      default: null,
    },

    // Permission Levels
    permissions: {
      canLogin: { type: Boolean, default: true },
      canBrowse: { type: Boolean, default: true },
      canPurchase: { type: Boolean, default: true },
      canComment: { type: Boolean, default: true },
    },

    // Admin Notes
    adminNotes: {
      type: String,
      default: "",
    },

    // Status
    status: {
      type: String,
      enum: ["active", "banned", "suspended", "pending"],
      default: "active",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("UserManagement", userManagementSchema);
