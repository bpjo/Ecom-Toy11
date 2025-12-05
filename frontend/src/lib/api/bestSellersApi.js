/**
 * Best Sellers API Client for Frontend
 * Handles fetching best sellers for homepage
 */

import { ApiResponseHandler, ApiError } from "./errorHandler";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

class BestSellersApiClient {
  constructor(baseUrl = API_BASE_URL) {
    this.baseUrl = baseUrl;
    this.endpoint = `${baseUrl}/best-sellers`;
  }

  /**
   * Get all active best sellers (for homepage)
   */
  async getAllBestSellers() {
    try {
      const response = await fetch(this.endpoint);
      const data = await ApiResponseHandler.handleJson(response);

      if (!data.success) {
        throw new ApiError(500, data.message || "Failed to fetch best sellers");
      }

      return data.data || [];
    } catch (error) {
      console.error("Error fetching best sellers:", error);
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
      return new ApiError(0, "Network error - unable to connect to server", [
        "Check if the server is running at " + this.baseUrl,
      ]);
    }

    return new ApiError(500, error.message || "An unexpected error occurred", [error.message]);
  }
}

export const bestSellersApi = new BestSellersApiClient();
export default BestSellersApiClient;
