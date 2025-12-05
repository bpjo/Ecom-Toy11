/**
 * Product API Client for Frontend
 * Handles all product-related API calls
 */

import { ApiResponseHandler, ApiError, retryAsync } from "./errorHandler";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

class ProductApiClient {
  constructor(baseUrl = API_BASE_URL) {
    this.baseUrl = baseUrl;
    this.productsEndpoint = `${baseUrl}/products`;
  }

  /**
   * Get all active products (for customers) with advanced filtering
   */
  async getAllProducts(filters = {}) {
    try {
      const params = new URLSearchParams();
      if (filters.category) params.append("category", filters.category);
      if (filters.ageGroup) params.append("ageGroup", filters.ageGroup);
      if (filters.brand) params.append("brand", filters.brand);
      if (filters.search) params.append("search", filters.search);
      if (filters.minPrice) params.append("minPrice", filters.minPrice);
      if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);
      if (filters.inStock) params.append("inStock", filters.inStock);
      if (filters.sort) params.append("sort", filters.sort);
      if (filters.page) params.append("page", filters.page);
      if (filters.limit) params.append("limit", filters.limit);

      const queryString = params.toString();
      const url = queryString ? `${this.productsEndpoint}?${queryString}` : this.productsEndpoint;

      const response = await fetch(url);
      const data = await ApiResponseHandler.handleJson(response);

      if (!data.success) {
        throw new ApiError(500, data.message || "Failed to fetch products");
      }

      // Extract products array from response data
      const { products = [], pagination = {} } = data.data || {};
      return products || data.data || [];
    } catch (error) {
      console.error("Error fetching products:", error);
      throw this.handleError(error);
    }
  }

  /**
   * Get single product by ID
   */
  async getProductById(id) {
    try {
      const response = await fetch(`${this.productsEndpoint}/${id}`);
      const data = await ApiResponseHandler.handleJson(response);

      if (!data.success) {
        throw new ApiError(500, data.message || "Failed to fetch product");
      }

      // Extract product from response data
      const { product } = data.data || {};
      return product || data.data;
    } catch (error) {
      console.error("Error fetching product:", error);
      throw this.handleError(error);
    }
  }

  /**
   * Get single product by slug (for PDP)
   */
  async getProductBySlug(slug) {
    try {
      const response = await fetch(`${this.productsEndpoint}/by-slug/${slug}`);
      const data = await ApiResponseHandler.handleJson(response);

      if (!data.success) {
        throw new ApiError(500, data.message || "Failed to fetch product");
      }

      // Extract product from response data
      const { product } = data.data || {};
      return product || data.data;
    } catch (error) {
      console.error("Error fetching product by slug:", error);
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

export const productApi = new ProductApiClient();
export default ProductApiClient;
