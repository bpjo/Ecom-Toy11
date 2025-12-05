const express = require("express");
const router = express.Router();
const Blog = require("../models/Blog");
const { sendResponse, sendError } = require("../utils/apiResponse");
const { asyncHandler } = require("../middleware/errorHandler");
const logger = require("../utils/logger");

/**
 * GET all active blogs (for customers/frontend)
 */
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const blogs = await Blog.find({ isActive: true }).sort({ createdAt: -1 });

    logger.success("Blogs fetched successfully", { count: blogs.length });
    sendResponse(res, 200, { blogs }, `Found ${blogs.length} blogs`);
  })
);

/**
 * GET all blogs for admin (including inactive)
 */
router.get(
  "/admin/all",
  asyncHandler(async (req, res) => {
    const blogs = await Blog.find().sort({ createdAt: -1 });

    logger.success("Admin blogs fetched", { count: blogs.length });
    sendResponse(res, 200, { blogs }, `Found ${blogs.length} blogs`);
  })
);

/**
 * GET single blog by ID
 */
router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      logger.warn("Blog not found", { id: req.params.id });
      return sendError(res, 404, "Blog not found");
    }

    logger.success("Blog fetched", { id: req.params.id });
    sendResponse(res, 200, { blog }, "Blog fetched successfully");
  })
);

/**
 * CREATE new blog
 */
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { title, description, image } = req.body;

    // Validation
    if (!title || !description || !image) {
      return sendError(res, 400, "Title, description, and image are required");
    }

    const newBlog = new Blog({
      title,
      description,
      image,
      isActive: true,
    });

    const savedBlog = await newBlog.save();

    logger.success("Blog created successfully", { id: savedBlog._id, title });
    sendResponse(res, 201, { blog: savedBlog }, "Blog created successfully");
  })
);

/**
 * UPDATE blog by ID
 */
router.put(
  "/:id",
  asyncHandler(async (req, res) => {
    const { title, description, image, isActive } = req.body;

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      logger.warn("Blog not found for update", { id: req.params.id });
      return sendError(res, 404, "Blog not found");
    }

    // Update fields
    if (title !== undefined) blog.title = title;
    if (description !== undefined) blog.description = description;
    if (image !== undefined) blog.image = image;
    if (isActive !== undefined) blog.isActive = isActive;

    const updatedBlog = await blog.save();

    logger.success("Blog updated successfully", { id: req.params.id, title });
    sendResponse(res, 200, { blog: updatedBlog }, "Blog updated successfully");
  })
);

/**
 * DELETE blog by ID
 */
router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const blog = await Blog.findByIdAndDelete(req.params.id);

    if (!blog) {
      logger.warn("Blog not found for deletion", { id: req.params.id });
      return sendError(res, 404, "Blog not found");
    }

    logger.success("Blog deleted successfully", { id: req.params.id });
    sendResponse(res, 200, { blog }, "Blog deleted successfully");
  })
);

/**
 * TOGGLE active status
 */
router.patch(
  "/:id/toggle",
  asyncHandler(async (req, res) => {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      logger.warn("Blog not found for toggle", { id: req.params.id });
      return sendError(res, 404, "Blog not found");
    }

    blog.isActive = !blog.isActive;
    const updated = await blog.save();

    logger.success("Blog status toggled", {
      id: req.params.id,
      isActive: updated.isActive,
    });
    sendResponse(res, 200, { blog: updated }, "Blog status updated successfully");
  })
);

module.exports = router;
