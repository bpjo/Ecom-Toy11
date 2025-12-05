/**
 * Reviews API Client for Frontend
 * Handles fetching and posting reviews
 */

import { ApiResponseHandler, ApiError } from "./errorHandler";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

class ReviewsApiClient {
  constructor(baseUrl = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  /**
   * Get all reviews for a product
   */
  async getReviewsByProduct(productId, page = 1, limit = 10) {
    try {
      const response = await fetch(
        `${this.baseUrl}/products/${productId}/reviews?page=${page}&limit=${limit}`
      );
      const data = await ApiResponseHandler.handleJson(response);

      if (!data.success) {
        throw new ApiError(500, data.message || "Failed to fetch reviews");
      }

      return {
        reviews: data.data || [],
        pagination: data.meta || { totalCount: 0, page, limit },
      };
    } catch (error) {
      console.error("Error fetching reviews:", error);
      throw this.handleError(error);
    }
  }

  /**
   * Get review statistics for a product
   */
  async getReviewStats(productId) {
    try {
      const response = await fetch(`${this.baseUrl}/products/stats/${productId}`);
      const data = await ApiResponseHandler.handleJson(response);

      if (!data.success) {
        throw new ApiError(500, data.message || "Failed to fetch review stats");
      }

      return data.data;
    } catch (error) {
      console.error("Error fetching review stats:", error);
      throw this.handleError(error);
    }
  }

  /**
   * Post a new review
   */
  async createReview(productId, reviewData) {
    try {
      const { userName, rating, title, comment } = reviewData;

      if (!userName || !rating || !title || !comment) {
        throw new ApiError(400, "All review fields are required");
      }

      const response = await fetch(`${this.baseUrl}/products/${productId}/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userName,
          rating: parseInt(rating),
          title,
          comment,
        }),
      });

      const data = await ApiResponseHandler.handleJson(response);

      if (!data.success) {
        throw new ApiError(
          response.status || 400,
          data.message || "Failed to create review"
        );
      }

      return data.data;
    } catch (error) {
      console.error("Error creating review:", error);
      throw this.handleError(error);
    }
  }

  /**
   * Handle different types of errors
   */
  handleError(error) {
    if (error instanceof ApiError) {
      return error;
    }

    if (error instanceof TypeError) {
      return new ApiError(
        0,
        "Network error - unable to connect to server",
        ["Check if the server is running"]
      );
    }

    return new ApiError(500, error.message || "An unexpected error occurred", [error.message]);
  }
}

export const reviewsApi = new ReviewsApiClient();
export default ReviewsApiClient;
