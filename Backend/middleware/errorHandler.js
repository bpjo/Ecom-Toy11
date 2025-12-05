/**
 * Global Error Handling Middleware
 */

const { sendError } = require("../utils/apiResponse");

/**
 * Async wrapper to catch errors in async route handlers
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

/**
 * Global error handler middleware
 * Must be used as the last middleware in Express app
 */
const errorHandler = (err, req, res, next) => {
  console.error("Error Details:", {
    message: err.message,
    statusCode: err.statusCode,
    stack: err.stack,
  });

  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  const errors = err.errors || [];

  sendError(res, statusCode, message, errors);
};

module.exports = {
  asyncHandler,
  errorHandler,
};
