const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const { ApiResponseHandler } = require("../utils/apiResponse");
const { asyncHandler } = require("../middleware/errorHandler");

/**
 * Create a new order (POST /api/orders)
 */
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const {
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      billingAddress,
      items,
      subtotal,
      taxAmount,
      shippingCost,
      totalAmount,
      paymentMethod,
      shippingMethod = "standard",
      notes,
    } = req.body;

    // Validation
    if (!customerName || !customerEmail || !customerPhone) {
      return ApiResponseHandler.sendError(res, 400, "Customer details are required");
    }

    if (!shippingAddress || !shippingAddress.addressLine1 || !shippingAddress.city) {
      return ApiResponseHandler.sendError(res, 400, "Complete shipping address is required");
    }

    if (!items || items.length === 0) {
      return ApiResponseHandler.sendError(res, 400, "Order must contain at least one item");
    }

    if (!paymentMethod) {
      return ApiResponseHandler.sendError(res, 400, "Payment method is required");
    }

    const newOrder = new Order({
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      billingAddress: billingAddress || shippingAddress,
      items,
      subtotal,
      taxAmount,
      shippingCost,
      totalAmount,
      paymentMethod,
      shippingMethod,
      notes,
      userId: req.user?._id || null,
    });

    const savedOrder = await newOrder.save();

    ApiResponseHandler.sendResponse(
      res,
      201,
      "Order created successfully",
      savedOrder
    );
  })
);

/**
 * Get all orders (for admin)
 */
router.get(
  "/admin/all",
  asyncHandler(async (req, res) => {
    const { page = 1, limit = 10, status, email } = req.query;

    const query = {};
    if (status) query.orderStatus = status;
    if (email) query.customerEmail = new RegExp(email, "i");

    const orders = await Order.find(query)
      .sort({ orderDate: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate("userId", "email name")
      .populate("items.productId", "name slug");

    const total = await Order.countDocuments(query);

    ApiResponseHandler.sendResponse(res, 200, "Orders fetched successfully", {
      orders,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    });
  })
);

/**
 * Get user's orders
 */
router.get(
  "/user/:userId",
  asyncHandler(async (req, res) => {
    const { userId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const orders = await Order.find({ userId })
      .sort({ orderDate: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate("items.productId", "name slug image");

    const total = await Order.countDocuments({ userId });

    ApiResponseHandler.sendResponse(res, 200, "User orders fetched successfully", {
      orders,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    });
  })
);

/**
 * Get single order by ID
 */
router.get(
  "/:orderId",
  asyncHandler(async (req, res) => {
    const { orderId } = req.params;

    const order = await Order.findById(orderId)
      .populate("userId", "email name phone")
      .populate("items.productId", "name slug image");

    if (!order) {
      return ApiResponseHandler.sendError(res, 404, "Order not found");
    }

    ApiResponseHandler.sendResponse(res, 200, "Order fetched successfully", order);
  })
);

/**
 * Get order by order ID string
 */
router.get(
  "/lookup/:orderIdString",
  asyncHandler(async (req, res) => {
    const { orderIdString } = req.params;

    const order = await Order.findOne({ orderId: orderIdString })
      .populate("userId", "email name phone")
      .populate("items.productId", "name slug image");

    if (!order) {
      return ApiResponseHandler.sendError(res, 404, "Order not found");
    }

    ApiResponseHandler.sendResponse(res, 200, "Order fetched successfully", order);
  })
);

/**
 * Update order status (for admin)
 */
router.put(
  "/:orderId/status",
  asyncHandler(async (req, res) => {
    const { orderId } = req.params;
    const { orderStatus, trackingNumber } = req.body;

    const validStatuses = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"];
    if (!validStatuses.includes(orderStatus)) {
      return ApiResponseHandler.sendError(res, 400, "Invalid order status");
    }

    // First fetch the existing order
    let order = await Order.findById(orderId);
    if (!order) {
      return ApiResponseHandler.sendError(res, 404, "Order not found");
    }

    // Update with new status and tracking number
    order = await Order.findByIdAndUpdate(
      orderId,
      {
        orderStatus,
        trackingNumber: trackingNumber || order.trackingNumber,
      },
      { new: true, runValidators: true }
    );

    ApiResponseHandler.sendResponse(res, 200, "Order status updated successfully", order);
  })
);

/**
 * Update payment status
 */
router.put(
  "/:orderId/payment",
  asyncHandler(async (req, res) => {
    const { orderId } = req.params;
    const { paymentStatus, transactionId } = req.body;

    const validStatuses = ["pending", "completed", "failed", "refunded"];
    if (!validStatuses.includes(paymentStatus)) {
      return ApiResponseHandler.sendError(res, 400, "Invalid payment status");
    }

    // First fetch the existing order
    let order = await Order.findById(orderId);
    if (!order) {
      return ApiResponseHandler.sendError(res, 404, "Order not found");
    }

    // Update with new payment status and transaction ID
    order = await Order.findByIdAndUpdate(
      orderId,
      {
        paymentStatus,
        transactionId: transactionId || order.transactionId,
      },
      { new: true }
    );

    ApiResponseHandler.sendResponse(res, 200, "Payment status updated successfully", order);
  })
);

/**
 * Cancel order
 */
router.put(
  "/:orderId/cancel",
  asyncHandler(async (req, res) => {
    const { orderId } = req.params;
    const { cancellationReason } = req.body;

    const order = await Order.findByIdAndUpdate(
      orderId,
      {
        isCancelled: true,
        orderStatus: "cancelled",
        cancellationReason: cancellationReason || "Customer requested cancellation",
      },
      { new: true }
    );

    if (!order) {
      return ApiResponseHandler.sendError(res, 404, "Order not found");
    }

    ApiResponseHandler.sendResponse(res, 200, "Order cancelled successfully", order);
  })
);

/**
 * Get order statistics (for admin dashboard)
 */
router.get(
  "/stats/summary",
  asyncHandler(async (req, res) => {
    const totalOrders = await Order.countDocuments();
    const totalRevenue = await Order.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$totalAmount" },
        },
      },
    ]);

    const ordersByStatus = await Order.aggregate([
      {
        $group: {
          _id: "$orderStatus",
          count: { $sum: 1 },
        },
      },
    ]);

    const recentOrders = await Order.find()
      .sort({ orderDate: -1 })
      .limit(5)
      .select("orderId customerName totalAmount orderStatus orderDate");

    ApiResponseHandler.sendResponse(res, 200, "Order statistics fetched", {
      totalOrders,
      totalRevenue: totalRevenue[0]?.total || 0,
      ordersByStatus,
      recentOrders,
    });
  })
);

module.exports = router;
