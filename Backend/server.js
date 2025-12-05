const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const { errorHandler } = require("./middleware/errorHandler");
const logger = require("./utils/logger");

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || ["http://localhost:3000", "http://localhost:3001"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "Accept"]
}));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Connect to MongoDB with better error handling
let mongoConnected = false;

mongoose
  .connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  })
  .then(() => {
    mongoConnected = true;
    logger.success("MongoDB connected successfully");
  })
  .catch((err) => {
    mongoConnected = false;
    logger.warn("MongoDB connection error", { message: err.message });
    logger.info(
      "Server will run without database - auth will not work until MongoDB is available"
    );
  });

// Routes
app.use("/api/blogs", require("./routes/blogs"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/categories", require("./routes/categories"));
app.use("/api/products", require("./routes/products"));
app.use("/api/products/:productId/reviews", require("./routes/reviews"));
app.use("/api/best-sellers", require("./routes/bestSellers"));
app.use("/api/outreach", require("./routes/outreach"));
app.use("/api/orders", require("./routes/orders"));

// Basic route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to worldToyCenter API",
    mongoConnected,
    status: "running",
  });
});

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    mongoConnected,
    timestamp: new Date().toISOString(),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    statusCode: 404,
    message: "Route not found",
    path: req.path,
  });
});

// Global error handling middleware (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  logger.success(`Server is running on port ${PORT}`);
  logger.info(`Visit: http://localhost:${PORT}`);
  if (!mongoConnected) {
    logger.warn("MongoDB not connected - check your IP whitelist in MongoDB Atlas");
  }
});

module.exports = app;
