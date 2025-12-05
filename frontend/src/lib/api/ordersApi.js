/**
 * Orders API Client for Frontend
 * Handles all order-related API calls
 */

import { ApiResponseHandler, ApiError } from "./errorHandler";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

class OrdersApiClient {
  constructor(baseUrl = API_BASE_URL) {
    this.baseUrl = baseUrl;
    this.ordersEndpoint = `${baseUrl}/orders`;
  }

  /**
   * Create a new order
   */
  async createOrder(orderData) {
    try {
      const response = await fetch(`${this.ordersEndpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const data = await ApiResponseHandler.handleJson(response);

      if (!data.success) {
        throw new ApiError(response.status, data.message || "Failed to create order");
      }

      return data.data;
    } catch (error) {
      console.error("Error creating order:", error);
      throw this.handleError(error);
    }
  }

  /**
   * Get user's orders
   */
  async getUserOrders(userId, page = 1, limit = 10) {
    try {
      const response = await fetch(
        `${this.ordersEndpoint}/user/${userId}?page=${page}&limit=${limit}`
      );

      const data = await ApiResponseHandler.handleJson(response);

      if (!data.success) {
        throw new ApiError(response.status, data.message || "Failed to fetch orders");
      }

      return data.data;
    } catch (error) {
      console.error("Error fetching user orders:", error);
      throw this.handleError(error);
    }
  }

  /**
   * Get single order by ID
   */
  async getOrderById(orderId) {
    try {
      const response = await fetch(`${this.ordersEndpoint}/${orderId}`);

      const data = await ApiResponseHandler.handleJson(response);

      if (!data.success) {
        throw new ApiError(response.status, data.message || "Order not found");
      }

      return data.data;
    } catch (error) {
      console.error("Error fetching order:", error);
      throw this.handleError(error);
    }
  }

  /**
   * Get order by order ID string (e.g., "ORD-1234567890")
   */
  async getOrderByOrderId(orderIdString) {
    try {
      const response = await fetch(`${this.ordersEndpoint}/lookup/${orderIdString}`);

      const data = await ApiResponseHandler.handleJson(response);

      if (!data.success) {
        throw new ApiError(response.status, data.message || "Order not found");
      }

      return data.data;
    } catch (error) {
      console.error("Error fetching order by order ID:", error);
      throw this.handleError(error);
    }
  }

  /**
   * Cancel order
   */
  async cancelOrder(orderId, cancellationReason) {
    try {
      const response = await fetch(`${this.ordersEndpoint}/${orderId}/cancel`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ cancellationReason }),
      });

      const data = await ApiResponseHandler.handleJson(response);

      if (!data.success) {
        throw new ApiError(response.status, data.message || "Failed to cancel order");
      }

      return data.data;
    } catch (error) {
      console.error("Error cancelling order:", error);
      throw this.handleError(error);
    }
  }

  /**
   * Update order status (Admin)
   */
  async updateOrderStatus(orderId, orderStatus, trackingNumber = null) {
    try {
      const response = await fetch(`${this.ordersEndpoint}/${orderId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ orderStatus, trackingNumber }),
      });

      const data = await ApiResponseHandler.handleJson(response);

      if (!data.success) {
        throw new ApiError(
          response.status,
          data.message || "Failed to update order status"
        );
      }

      return data.data;
    } catch (error) {
      console.error("Error updating order status:", error);
      throw this.handleError(error);
    }
  }

  /**
   * Update payment status (Admin)
   */
  async updatePaymentStatus(orderId, paymentStatus, transactionId = null) {
    try {
      const response = await fetch(`${this.ordersEndpoint}/${orderId}/payment`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ paymentStatus, transactionId }),
      });

      const data = await ApiResponseHandler.handleJson(response);

      if (!data.success) {
        throw new ApiError(
          response.status,
          data.message || "Failed to update payment status"
        );
      }

      return data.data;
    } catch (error) {
      console.error("Error updating payment status:", error);
      throw this.handleError(error);
    }
  }

  /**
   * Get all orders (Admin)
   */
  async getAllOrders(page = 1, limit = 10, status = "", email = "") {
    try {
      let url = `${this.ordersEndpoint}/admin/all?page=${page}&limit=${limit}`;
      if (status) url += `&status=${status}`;
      if (email) url += `&email=${email}`;

      const response = await fetch(url);

      const data = await ApiResponseHandler.handleJson(response);

      if (!data.success) {
        throw new ApiError(response.status, data.message || "Failed to fetch orders");
      }

      return data.data;
    } catch (error) {
      console.error("Error fetching admin orders:", error);
      throw this.handleError(error);
    }
  }

  /**
   * Get order statistics (Admin)
   */
  async getOrderStatistics() {
    try {
      const response = await fetch(`${this.ordersEndpoint}/stats/summary`);

      const data = await ApiResponseHandler.handleJson(response);

      if (!data.success) {
        throw new ApiError(
          response.status,
          data.message || "Failed to fetch order statistics"
        );
      }

      return data.data;
    } catch (error) {
      console.error("Error fetching order statistics:", error);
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

export const ordersApi = new OrdersApiClient();
export default OrdersApiClient;
