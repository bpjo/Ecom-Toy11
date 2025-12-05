const express = require("express");
const router = express.Router();
const Category = require("../models/Category");
const { sendResponse, sendError } = require("../utils/apiResponse");
const { asyncHandler } = require("../middleware/errorHandler");
const logger = require("../utils/logger");

/**
 * GET all active categories (for customers)
 */
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const categories = await Category.find({ isActive: true }).sort({
      displayOrder: 1,
      createdAt: -1,
    });

    logger.success("Categories fetched successfully", { count: categories.length });
    sendResponse(res, 200, { categories }, `Found ${categories.length} categories`);
  })
);

/**
 * GET all categories for admin (including inactive)
 */
router.get(
  "/admin/all",
  asyncHandler(async (req, res) => {
    const categories = await Category.find().sort({
      displayOrder: 1,
      createdAt: -1,
    });

    logger.success("Admin categories fetched", { count: categories.length });
    sendResponse(res, 200, { categories }, `Found ${categories.length} categories`);
  })
);

/**
 * GET single category by ID
 */
router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const category = await Category.findById(req.params.id);

    if (!category) {
      logger.warn("Category not found", { id: req.params.id });
      return sendError(res, 404, "Category not found");
    }

    logger.success("Category fetched", { id: req.params.id });
    sendResponse(res, 200, { category }, "Category fetched successfully");
  })
);

/**
 * GET single category by slug
 */
router.get(
  "/by-slug/:slug",
  asyncHandler(async (req, res) => {
    const category = await Category.findOne({ slug: req.params.slug, isActive: true });

    if (!category) {
      logger.warn("Category not found by slug", { slug: req.params.slug });
      return sendError(res, 404, "Category not found");
    }

    logger.success("Category fetched by slug", { slug: req.params.slug });
    sendResponse(res, 200, { category }, "Category fetched successfully");
  })
);

/**
 * CREATE new category
 */
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { name, description, image, icon, color, displayOrder } = req.body;

    // Validation
    if (!name) {
      return sendError(res, 400, "Category name is required");
    }

    // Check if category already exists
    const existingCategory = await Category.findOne({ 
      name: { $regex: `^${name}$`, $options: "i" } 
    });

    if (existingCategory) {
      return sendError(res, 400, "Category with this name already exists");
    }

    // Create slug from name
    const slug = name
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "");

    const newCategory = new Category({
      name,
      slug,
      description: description || "",
      image: image || null,
      color: color || "#FFE5B4",
      displayOrder: displayOrder || 0,
      isActive: true,
    });

    const savedCategory = await newCategory.save();

    logger.success("Category created successfully", { id: savedCategory._id, name });
    sendResponse(res, 201, { category: savedCategory }, "Category created successfully");
  })
);

/**
 * UPDATE category by ID
 */
router.put(
  "/:id",
  asyncHandler(async (req, res) => {
    const { name, description, image, color, displayOrder, isActive } = req.body;

    const category = await Category.findById(req.params.id);

    if (!category) {
      logger.warn("Category not found for update", { id: req.params.id });
      return sendError(res, 404, "Category not found");
    }

    // Update fields
    if (name) {
      // Check if new name already exists (excluding current category)
      const existingCategory = await Category.findOne({
        name: { $regex: `^${name}$`, $options: "i" },
        _id: { $ne: req.params.id },
      });

      if (existingCategory) {
        return sendError(res, 400, "Category with this name already exists");
      }

      category.name = name;
      category.slug = name
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^\w-]/g, "");
    }

    if (description !== undefined) category.description = description;
    if (image !== undefined) category.image = image;
    if (color !== undefined) category.color = color;
    if (displayOrder !== undefined) category.displayOrder = displayOrder;
    if (isActive !== undefined) category.isActive = isActive;

    const updatedCategory = await category.save();

    logger.success("Category updated successfully", { id: req.params.id, name });
    sendResponse(res, 200, { category: updatedCategory }, "Category updated successfully");
  })
);

/**
 * DELETE category by ID
 */
router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const category = await Category.findByIdAndDelete(req.params.id);

    if (!category) {
      logger.warn("Category not found for deletion", { id: req.params.id });
      return sendError(res, 404, "Category not found");
    }

    logger.success("Category deleted successfully", { id: req.params.id });
    sendResponse(res, 200, { category }, "Category deleted successfully");
  })
);

/**
 * TOGGLE active status
 */
router.patch(
  "/:id/toggle",
  asyncHandler(async (req, res) => {
    const category = await Category.findById(req.params.id);

    if (!category) {
      logger.warn("Category not found for toggle", { id: req.params.id });
      return sendError(res, 404, "Category not found");
    }

    category.isActive = !category.isActive;
    const updated = await category.save();

    logger.success("Category status toggled", {
      id: req.params.id,
      isActive: updated.isActive,
    });
    sendResponse(res, 200, { category: updated }, "Category status updated successfully");
  })
);

module.exports = router;
