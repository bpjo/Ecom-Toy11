/**
 * Standardized API Response Handler
 * Ensures consistent response format across all endpoints
 */

class ApiResponse {
  constructor(statusCode, data, message = "Success") {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.success = statusCode < 400;
  }
}

class ApiError extends Error {
  constructor(statusCode, message = "Something went wrong", errors = []) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.data = null;
  }
}

/**
 * Response handler middleware
 */
const sendResponse = (res, statusCode, data = null, message = "Success") => {
  res.status(statusCode).json(new ApiResponse(statusCode, data, message));
};

/**
 * Error handler middleware
 */
const sendError = (res, statusCode, message = "Something went wrong", errors = []) => {
  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    errors,
  });
};

/**
 * ApiResponseHandler class for consistent response handling
 */
class ApiResponseHandler {
  static sendResponse(res, statusCode, message = "Success", data = null) {
    res.status(statusCode).json({
      success: statusCode < 400,
      statusCode,
      message,
      data,
    });
  }

  static sendError(res, statusCode, message = "Something went wrong", errors = []) {
    res.status(statusCode).json({
      success: false,
      statusCode,
      message,
      errors,
    });
  }
}

module.exports = {
  ApiResponse,
  ApiError,
  sendResponse,
  sendError,
  ApiResponseHandler,
};
