const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    // Order Reference
    orderId: {
      type: String,
      unique: true,
      sparse: true,
      default: () => `ORD-${Date.now()}`,
    },

    // User Info
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },

    // Customer Information
    customerName: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true,
    },
    customerEmail: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    customerPhone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },

    // Shipping Address
    shippingAddress: {
      addressLine1: {
        type: String,
        required: [true, "Address is required"],
        trim: true,
      },
      addressLine2: {
        type: String,
        trim: true,
      },
      city: {
        type: String,
        required: [true, "City is required"],
        trim: true,
      },
      state: {
        type: String,
        required: [true, "State is required"],
        trim: true,
      },
      pincode: {
        type: String,
        required: [true, "Pincode is required"],
        trim: true,
      },
      country: {
        type: String,
        default: "India",
      },
    },

    // Billing Address (optional, can be same as shipping)
    billingAddress: {
      addressLine1: String,
      addressLine2: String,
      city: String,
      state: String,
      pincode: String,
      country: String,
    },

    // Order Items
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        productName: String,
        productImage: String,
        productPrice: {
          type: Number,
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
        subtotal: {
          type: Number,
          required: true,
        },
      },
    ],

    // Pricing
    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },
    taxAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    taxRate: {
      type: Number,
      default: 18, // 18% GST for India
    },
    shippingCost: {
      type: Number,
      required: true,
      min: 0,
    },
    discount: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    // Shipping Method
    shippingMethod: {
      type: String,
      enum: ["standard", "express", "overnight"],
      default: "standard",
    },

    // Payment Information
    paymentMethod: {
      type: String,
      enum: ["credit-card", "debit-card", "upi", "wallet", "cash-on-delivery"],
      required: [true, "Payment method is required"],
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "completed", "failed", "refunded"],
      default: "pending",
    },
    transactionId: {
      type: String,
      sparse: true,
    },

    // Order Status
    orderStatus: {
      type: String,
      enum: ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
    },

    // Tracking
    trackingNumber: {
      type: String,
      sparse: true,
    },

    // Timestamps
    orderDate: {
      type: Date,
      default: Date.now,
    },
    estimatedDeliveryDate: Date,
    deliveredDate: Date,

    // Additional Info
    notes: {
      type: String,
      trim: true,
    },
    isCancelled: {
      type: Boolean,
      default: false,
    },
    cancellationReason: String,
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
orderSchema.index({ orderId: 1 });
orderSchema.index({ userId: 1 });
orderSchema.index({ customerEmail: 1 });
orderSchema.index({ orderDate: -1 });

module.exports = mongoose.model("Order", orderSchema);
