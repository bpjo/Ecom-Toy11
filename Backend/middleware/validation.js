/**
 * Request validation middleware
 */

const { validateProductData, sanitizeProductData } = require("../utils/validation");
const { ApiError } = require("../utils/apiResponse");

/**
 * Middleware to validate product data in request body
 */
const validateProductRequest = (req, res, next) => {
  try {
    const { isValid, errors } = validateProductData(req.body);

    if (!isValid) {
      return res.status(400).json({
        success: false,
        statusCode: 400,
        message: "Validation failed",
        errors,
      });
    }

    // Sanitize data and attach to request
    req.body = sanitizeProductData(req.body);
    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      statusCode: 500,
      message: "Validation error",
      errors: [error.message],
    });
  }
};

module.exports = {
  validateProductRequest,
};
