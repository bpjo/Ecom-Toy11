const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Blog title is required"],
      trim: true,
      minlength: [5, "Blog title must be at least 5 characters"],
      maxlength: [200, "Blog title cannot exceed 200 characters"],
    },
    description: {
      type: String,
      required: [true, "Blog description is required"],
      trim: true,
      minlength: [20, "Blog description must be at least 20 characters"],
      maxlength: [5000, "Blog description cannot exceed 5000 characters"],
    },
    image: {
      type: String,
      required: [true, "Blog image is required"],
      default: null,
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

// Middleware to update the updatedAt field
blogSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

// Index for faster queries
blogSchema.index({ isActive: 1, createdAt: -1 });

module.exports = mongoose.model("Blog", blogSchema);
