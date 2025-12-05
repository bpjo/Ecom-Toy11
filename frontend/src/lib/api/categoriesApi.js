/**
 * Categories API Client for Frontend
 * Handles all category-related API calls
 */

import { ApiResponseHandler, ApiError } from "./errorHandler";

// Use http://localhost:4000/api as default if env var not set
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

class CategoriesApiClient {
  constructor(baseUrl = API_BASE_URL) {
    this.baseUrl = baseUrl;
    this.categoriesEndpoint = `${baseUrl}/categories`;
  }

  /**
   * Get all active categories (for customers)
   */
  async getAllCategories() {
    try {
      console.log("Fetching categories from:", this.categoriesEndpoint);
      
      const response = await fetch(this.categoriesEndpoint, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        credentials: 'include',
      });
      
      console.log("Response status:", response.status, response.statusText);
      
      if (!response.ok) {
        console.error("Response status:", response.status);
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      console.log("Categories response:", data);

      if (!data.success) {
        throw new ApiError(500, data.message || "Failed to fetch categories");
      }

      const { categories = [] } = data.data || {};
      return categories || [];
    } catch (error) {
      console.error("Error fetching categories:", error.message);
      throw this.handleError(error);
    }
  }

  /**
   * Get single category by ID
   */
  async getCategoryById(id) {
    try {
      const response = await fetch(`${this.categoriesEndpoint}/${id}`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      if (!data.success) {
        throw new ApiError(500, data.message || "Failed to fetch category");
      }

      const { category } = data.data || {};
      return category || data.data;
    } catch (error) {
      console.error("Error fetching category:", error);
      throw this.handleError(error);
    }
  }

  /**
   * Get single category by slug
   */
  async getCategoryBySlug(slug) {
    try {
      const response = await fetch(`${this.categoriesEndpoint}/by-slug/${slug}`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      if (!data.success) {
        throw new ApiError(500, data.message || "Failed to fetch category");
      }

      const { category } = data.data || {};
      return category || data.data;
    } catch (error) {
      console.error("Error fetching category by slug:", error);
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
      const hints = [
        `Backend URL: ${this.baseUrl}`,
        "Troubleshooting Steps:",
        "1. Is backend running? (npm start in Backend folder)",
        "2. Is backend on correct port? (default: 4000)",
        "3. Check NEXT_PUBLIC_API_URL env variable",
        "4. Check browser console for CORS errors",
        "5. Verify firewall allows port 4000",
      ];
      
      return new ApiError(0, "Failed to connect to backend - Network error", hints);
    }

    return new ApiError(500, error.message || "An unexpected error occurred", [error.message]);
  }
}

export const categoriesApi = new CategoriesApiClient();
export default CategoriesApiClient;
