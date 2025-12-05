/**
 * API Response Handler for Frontend
 * Standardizes API responses and error handling
 */

export class ApiResponseHandler {
  static handle(response) {
    if (!response.ok) {
      throw new ApiError(
        response.status,
        response.statusText,
        `HTTP Error: ${response.status}`
      );
    }
    return response.json();
  }

  static async handleJson(response) {
    const data = await response.json();

    if (!response.ok) {
      throw new ApiError(
        response.status,
        data.message || response.statusText,
        data.errors || [data.message || "Unknown error"]
      );
    }

    return data;
  }
}

export class ApiError extends Error {
  constructor(statusCode = 500, message = "Unknown error", details = []) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.details = Array.isArray(details) ? details : [details];
  }

  isValidationError() {
    return this.statusCode === 400;
  }

  isNotFound() {
    return this.statusCode === 404;
  }

  isServerError() {
    return this.statusCode >= 500;
  }

  isNetworkError() {
    return this.statusCode === 0 || !this.statusCode;
  }
}

/**
 * Retry logic for failed requests
 */
export const retryAsync = async (fn, maxRetries = 3, delayMs = 1000) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      if (error.statusCode && error.statusCode < 500) throw error;
      await new Promise((resolve) => setTimeout(resolve, delayMs * Math.pow(2, i)));
    }
  }
};
