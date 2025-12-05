const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      minlength: [3, "Product name must be at least 3 characters"],
      maxlength: [100, "Product name cannot exceed 100 characters"],
    },
    slug: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
      lowercase: true,
      description: "URL-friendly unique identifier for the product",
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
    shortDescription: {
      type: String,
      trim: true,
      maxlength: [200, "Short description cannot exceed 200 characters"],
      description: "One-liner for PDP cards and SEO",
    },
    longDescription: {
      type: String,
      trim: true,
      description: "Rich text or multi-paragraph description for PDP",
    },
    keyFeatures: {
      type: [String],
      default: [],
      description: "Array of key feature bullet points",
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price cannot be negative"],
    },
    category: {
      type: String,
      enum: [
        "Action Toys",
        "Art & Craft",
        "Construction & Building",
        "Dolls & Roleplay",
        "Games & Puzzles",
      ],
      required: [true, "Category is required"],
    },
    ageGroup: {
      type: String,
      enum: [
        "0-18 months",
        "18-36 months",
        "3-5 years",
        "5-7 years",
        "7-9 years",
        "9-12 years",
        "12+ years",
      ],
      required: [true, "Age group is required"],
    },
    brand: {
      type: String,
      enum: [
        "LEGO",
        "Hasbro",
        "Mattel",
        "Fisher-Price",
        "Barbie",
        "Hot Wheels",
        "Disney",
        "Marvel",
        "Generic",
      ],
      default: "Generic",
    },
    stock: {
      type: Number,
      required: [true, "Stock quantity is required"],
      min: [0, "Stock cannot be negative"],
      default: 0,
    },
    discount: {
      type: Number,
      min: [0, "Discount cannot be negative"],
      max: [100, "Discount cannot exceed 100%"],
      default: 0,
    },
    image: {
      type: String, // Will store base64 or image URL
      default: null,
    },
    images: {
      type: [String],
      default: [],
      description: "Array of additional product images for gallery",
    },
    specifications: {
      type: Map,
      of: String,
      default: new Map(),
      description: "Key-value pairs for product specs (Material, Dimensions, etc)",
    },
    ratingAverage: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
      description: "Average rating from reviews (0-5)",
    },
    ratingCount: {
      type: Number,
      default: 0,
      min: 0,
      description: "Total number of reviews",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Index for slug lookups
productSchema.index({ slug: 1 });
productSchema.index({ isActive: 1 });

// Middleware to update the updatedAt field
productSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model("Product", productSchema);
