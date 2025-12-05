const express = require("express");
const router = express.Router();
const BestSeller = require("../models/BestSeller");
const { sendResponse, sendError } = require("../utils/apiResponse");
const { asyncHandler } = require("../middleware/errorHandler");
const { validateProductRequest } = require("../middleware/validation");
const logger = require("../utils/logger");

/**
 * PUBLIC ROUTES
 */

/**
 * GET all active best sellers (for customer homepage)
 */
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const bestSellers = await BestSeller.find({ isActive: true }).sort({
      sortOrder: 1,
      createdAt: -1,
    });

    logger.success("Best sellers fetched successfully", { count: bestSellers.length });
    sendResponse(res, 200, bestSellers, `Found ${bestSellers.length} best sellers`);
  })
);

/**
 * ADMIN ROUTES
 */

/**
 * GET all best sellers for admin (including inactive)
 */
router.get(
  "/admin/all",
  asyncHandler(async (req, res) => {
    const bestSellers = await BestSeller.find().sort({ sortOrder: 1, createdAt: -1 });

    logger.success("Admin best sellers fetched", { count: bestSellers.length });
    sendResponse(res, 200, bestSellers, `Found ${bestSellers.length} best sellers`);
  })
);

/**
 * GET single best seller by ID
 */
router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const bestSeller = await BestSeller.findById(req.params.id);

    if (!bestSeller) {
      logger.warn("Best seller not found", { id: req.params.id });
      return sendError(res, 404, "Best seller not found");
    }

    logger.success("Best seller fetched", { id: req.params.id });
    sendResponse(res, 200, bestSeller, "Best seller fetched successfully");
  })
);

/**
 * CREATE new best seller
 */
router.post(
  "/",
  validateProductRequest,
  asyncHandler(async (req, res) => {
    const {
      name,
      description,
      price,
      category,
      ageGroup,
      brand,
      stock,
      discount,
      image,
      sortOrder,
      bestSellerBadge,
    } = req.body;

    const newBestSeller = new BestSeller({
      name,
      description,
      price,
      category,
      ageGroup,
      brand,
      stock,
      discount,
      image,
      sortOrder: sortOrder || 0,
      bestSellerBadge: bestSellerBadge || "Best Seller",
    });

    const savedBestSeller = await newBestSeller.save();

    logger.success("Best seller created successfully", {
      id: savedBestSeller._id,
      name,
    });
    sendResponse(res, 201, savedBestSeller, "Best seller created successfully");
  })
);

/**
 * UPDATE best seller by ID
 */
router.put(
  "/:id",
  validateProductRequest,
  asyncHandler(async (req, res) => {
    const {
      name,
      description,
      price,
      category,
      ageGroup,
      brand,
      stock,
      discount,
      image,
      sortOrder,
      bestSellerBadge,
      isActive,
    } = req.body;

    const bestSeller = await BestSeller.findById(req.params.id);

    if (!bestSeller) {
      logger.warn("Best seller not found for update", { id: req.params.id });
      return sendError(res, 404, "Best seller not found");
    }

    // Update fields
    if (name) bestSeller.name = name;
    if (description) bestSeller.description = description;
    if (price !== undefined) bestSeller.price = price;
    if (category) bestSeller.category = category;
    if (ageGroup) bestSeller.ageGroup = ageGroup;
    if (brand) bestSeller.brand = brand;
    if (stock !== undefined) bestSeller.stock = stock;
    if (discount !== undefined) bestSeller.discount = discount;
    if (image) bestSeller.image = image;
    if (sortOrder !== undefined) bestSeller.sortOrder = sortOrder;
    if (bestSellerBadge) bestSeller.bestSellerBadge = bestSellerBadge;
    if (isActive !== undefined) bestSeller.isActive = isActive;

    const updatedBestSeller = await bestSeller.save();

    logger.success("Best seller updated successfully", { id: req.params.id, name });
    sendResponse(res, 200, updatedBestSeller, "Best seller updated successfully");
  })
);

/**
 * DELETE best seller by ID (soft delete - mark as inactive)
 */
router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const bestSeller = await BestSeller.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!bestSeller) {
      logger.warn("Best seller not found for deletion", { id: req.params.id });
      return sendError(res, 404, "Best seller not found");
    }

    logger.success("Best seller deleted successfully", { id: req.params.id });
    sendResponse(res, 200, bestSeller, "Best seller deleted successfully");
  })
);

/**
 * TOGGLE active status
 */
router.patch(
  "/:id/toggle",
  asyncHandler(async (req, res) => {
    const bestSeller = await BestSeller.findById(req.params.id);

    if (!bestSeller) {
      logger.warn("Best seller not found for toggle", { id: req.params.id });
      return sendError(res, 404, "Best seller not found");
    }

    bestSeller.isActive = !bestSeller.isActive;
    const updated = await bestSeller.save();

    logger.success("Best seller status toggled", {
      id: req.params.id,
      isActive: updated.isActive,
    });
    sendResponse(res, 200, updated, "Best seller status updated successfully");
  })
);

module.exports = router;
