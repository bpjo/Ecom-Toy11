const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const { sendResponse, sendError } = require("../utils/apiResponse");
const { asyncHandler } = require("../middleware/errorHandler");
const { validateProductRequest } = require("../middleware/validation");
const { isValidObjectId } = require("../utils/validation");
const logger = require("../utils/logger");

/**
 * GET all products with optional filtering (for customers)
 */
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const { 
      category, 
      ageGroup, 
      brand, 
      search,
      minPrice,
      maxPrice,
      inStock,
      sort = "-createdAt",
      page = 1,
      limit = 12
    } = req.query;

    let filter = { isActive: true };

    if (category) filter.category = category;
    if (ageGroup) filter.ageGroup = ageGroup;
    if (brand) filter.brand = brand;

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseInt(minPrice);
      if (maxPrice) filter.price.$lte = parseInt(maxPrice);
    }

    if (inStock === "true") {
      filter.stock = { $gt: 0 };
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { shortDescription: { $regex: search, $options: "i" } },
        { longDescription: { $regex: search, $options: "i" } },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const products = await Product.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Product.countDocuments(filter);

    logger.success("Products fetched successfully", { count: products.length, total });
    sendResponse(res, 200, {
      products,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit))
      }
    }, `Found ${products.length} products`);
  })
);

/**
 * GET all products for admin (including inactive)
 */
router.get(
  "/admin/all",
  asyncHandler(async (req, res) => {
    const products = await Product.find().sort({ createdAt: -1 });

    logger.success("Admin products fetched", { count: products.length });
    sendResponse(res, 200, { products }, `Found ${products.length} products`);
  })
);

/**
 * GET single product by slug (for PDP)
 */
router.get(
  "/by-slug/:slug",
  asyncHandler(async (req, res) => {
    const product = await Product.findOne({ slug: req.params.slug, isActive: true });

    if (!product) {
      logger.warn("Product not found by slug", { slug: req.params.slug });
      return sendError(res, 404, "Product not found");
    }

    logger.success("Product fetched by slug", { slug: req.params.slug });
    sendResponse(res, 200, { product }, "Product fetched successfully");
  })
);

/**
 * GET single product by ID
 */
router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    // Validate ObjectId
    if (!isValidObjectId(req.params.id)) {
      logger.warn("Invalid product ID format", { id: req.params.id });
      return sendError(res, 400, "Invalid product ID format");
    }

    const product = await Product.findById(req.params.id);

    if (!product) {
      logger.warn("Product not found", { id: req.params.id });
      return sendError(res, 404, "Product not found");
    }

    logger.success("Product fetched", { id: req.params.id });
    sendResponse(res, 200, { product }, "Product fetched successfully");
  })
);

/**
 * CREATE new product
 */
router.post(
  "/",
  validateProductRequest,
  asyncHandler(async (req, res) => {
    const { name, description, price, category, ageGroup, brand, stock, discount, image } =
      req.body;

    const newProduct = new Product({
      name,
      description,
      price,
      category,
      ageGroup,
      brand,
      stock,
      discount,
      image,
    });

    const savedProduct = await newProduct.save();

    logger.success("Product created successfully", { id: savedProduct._id, name });
    sendResponse(res, 201, { product: savedProduct }, "Product created successfully");
  })
);

/**
 * UPDATE product by ID
 */
router.put(
  "/:id",
  validateProductRequest,
  asyncHandler(async (req, res) => {
    // Validate ObjectId
    if (!isValidObjectId(req.params.id)) {
      logger.warn("Invalid product ID format", { id: req.params.id });
      return sendError(res, 400, "Invalid product ID format");
    }

    const { name, description, price, category, ageGroup, brand, stock, discount, image } =
      req.body;

    const product = await Product.findById(req.params.id);

    if (!product) {
      logger.warn("Product not found for update", { id: req.params.id });
      return sendError(res, 404, "Product not found");
    }

    // Update fields
    if (name) product.name = name;
    if (description) product.description = description;
    if (price !== undefined) product.price = price;
    if (category) product.category = category;
    if (ageGroup) product.ageGroup = ageGroup;
    if (brand) product.brand = brand;
    if (stock !== undefined) product.stock = stock;
    if (discount !== undefined) product.discount = discount;
    if (image) product.image = image;

    const updatedProduct = await product.save();

    logger.success("Product updated successfully", { id: req.params.id, name });
    sendResponse(res, 200, { product: updatedProduct }, "Product updated successfully");
  })
);

/**
 * DELETE product by ID
 */
router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      logger.warn("Product not found for deletion", { id: req.params.id });
      return sendError(res, 404, "Product not found");
    }

    logger.success("Product deleted successfully", { id: req.params.id });
    sendResponse(res, 200, { product }, "Product deleted successfully");
  })
);

module.exports = router;
