const mongoose = require("mongoose");

/**
 * BestSeller Schema
 * Stores manually curated best seller products managed by admins
 * Reuses same data structure as Product model
 */

const bestSellerSchema = new mongoose.Schema(
  {
    // Product Details (same as Product model)
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      minlength: [2, "Product name must be at least 2 characters"],
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },

    category: {
      type: String,
      required: [true, "Category is required"],
    },

    ageGroup: {
      type: String,
      default: "All Ages",
    },

    brand: {
      type: String,
      default: "Generic",
    },

    stock: {
      type: Number,
      required: [true, "Stock quantity is required"],
      min: [0, "Stock cannot be negative"],
    },

    discount: {
      type: Number,
      default: 0,
      min: [0, "Discount cannot be negative"],
      max: [100, "Discount cannot exceed 100%"],
    },

    image: {
      type: String,
      default: null,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    // Best Seller Specific Fields
    sortOrder: {
      type: Number,
      default: 0,
      description: "Lower numbers appear first in the carousel",
    },

    bestSellerBadge: {
      type: String,
      default: "Best Seller",
      description: "Custom badge text to show on the card",
    },
  },
  {
    timestamps: true,
  }
);

// Index for sorting by sortOrder and createdAt
bestSellerSchema.index({ sortOrder: 1, createdAt: -1 });
bestSellerSchema.index({ isActive: 1, sortOrder: 1 });

module.exports = mongoose.model("BestSeller", bestSellerSchema);
