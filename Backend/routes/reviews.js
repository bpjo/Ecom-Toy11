const express = require("express");
const router = express.Router({ mergeParams: true });
const Review = require("../models/Review");
const Product = require("../models/Product");
const { sendResponse, sendError } = require("../utils/apiResponse");
const { asyncHandler } = require("../middleware/errorHandler");
const logger = require("../utils/logger");

/**
 * GET all reviews for a product with pagination
 */
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const { productId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const skip = (page - 1) * limit;

    const reviews = await Review.find({ productId, isApproved: true })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const totalCount = await Review.countDocuments({ productId, isApproved: true });

    // Get rating breakdown
    const ratingBreakdown = await Review.aggregate([
      { $match: { productId: require("mongoose").Types.ObjectId(productId), isApproved: true } },
      {
        $group: {
          _id: "$rating",
          count: { $sum: 1 },
        },
      },
    ]);

    const breakdown = {};
    ratingBreakdown.forEach((item) => {
      breakdown[item._id] = item.count;
    });

    logger.success("Reviews fetched", { productId, count: reviews.length });
    sendResponse(res, 200, reviews, `Found ${reviews.length} reviews`, {
      totalCount,
      page: parseInt(page),
      limit: parseInt(limit),
      ratingBreakdown: breakdown,
    });
  })
);

/**
 * GET review stats for a product (rating avg, count, breakdown)
 */
router.get(
  "/stats/:productId",
  asyncHandler(async (req, res) => {
    const { productId } = req.params;

    const product = await Product.findById(productId);
    if (!product) {
      return sendError(res, 404, "Product not found");
    }

    const ratingBreakdown = await Review.aggregate([
      {
        $match: {
          productId: require("mongoose").Types.ObjectId(productId),
          isApproved: true,
        },
      },
      {
        $group: {
          _id: "$rating",
          count: { $sum: 1 },
        },
      },
    ]);

    const breakdown = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    ratingBreakdown.forEach((item) => {
      breakdown[item._id] = item.count;
    });

    logger.success("Review stats fetched", { productId });
    sendResponse(res, 200, {
      averageRating: product.ratingAverage,
      totalReviews: product.ratingCount,
      ratingBreakdown: breakdown,
    });
  })
);

/**
 * POST create new review for a product
 */
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { productId } = req.params;
    const { userName, rating, title, comment, userId } = req.body;

    // Validation
    if (!userName || !rating || !title || !comment) {
      return sendError(res, 400, "All fields are required (userName, rating, title, comment)");
    }

    if (rating < 1 || rating > 5) {
      return sendError(res, 400, "Rating must be between 1 and 5");
    }

    if (title.length > 100) {
      return sendError(res, 400, "Title cannot exceed 100 characters");
    }

    if (comment.length > 1000) {
      return sendError(res, 400, "Comment cannot exceed 1000 characters");
    }

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return sendError(res, 404, "Product not found");
    }

    // Create review
    const newReview = new Review({
      productId,
      userId: userId || null,
      userName: userName.trim(),
      rating: parseInt(rating),
      title: title.trim(),
      comment: comment.trim(),
      isApproved: true,
    });

    const savedReview = await newReview.save();

    // Update product rating stats
    const allReviews = await Review.find({ productId, isApproved: true });
    const avgRating =
      allReviews.reduce((sum, rev) => sum + rev.rating, 0) / allReviews.length;

    await Product.findByIdAndUpdate(productId, {
      ratingAverage: Math.round(avgRating * 10) / 10,
      ratingCount: allReviews.length,
    });

    logger.success("Review created", { productId, rating });
    sendResponse(res, 201, savedReview, "Review created successfully");
  })
);

/**
 * DELETE a review (admin only for now)
 */
router.delete(
  "/:reviewId",
  asyncHandler(async (req, res) => {
    const { productId, reviewId } = req.params;

    const review = await Review.findByIdAndDelete(reviewId);
    if (!review) {
      return sendError(res, 404, "Review not found");
    }

    // Update product rating stats
    const allReviews = await Review.find({ productId, isApproved: true });
    const avgRating =
      allReviews.length > 0
        ? allReviews.reduce((sum, rev) => sum + rev.rating, 0) / allReviews.length
        : 0;

    await Product.findByIdAndUpdate(productId, {
      ratingAverage: allReviews.length > 0 ? Math.round(avgRating * 10) / 10 : 0,
      ratingCount: allReviews.length,
    });

    logger.success("Review deleted", { reviewId, productId });
    sendResponse(res, 200, review, "Review deleted successfully");
  })
);

module.exports = router;
