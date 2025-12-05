/**
 * Custom Hook for Product Management (Customer side)
 * Fetches and manages products
 */

"use client";

import { useState, useCallback } from "react";
import { productApi } from "@/lib/api/productApi";

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      setError(null);
      const data = await productApi.getAllProducts(filters);
      setProducts(data);
      return data;
    } catch (err) {
      const errorMessage = err.message || "Failed to fetch products";
      setError(errorMessage);
      console.error("Error fetching products:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getProductById = useCallback(async (id) => {
    try {
      setLoading(true);
      setError(null);
      const data = await productApi.getProductById(id);
      return data;
    } catch (err) {
      const errorMessage = err.message || "Failed to fetch product";
      setError(errorMessage);
      console.error("Error fetching product:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    products,
    loading,
    error,
    fetchProducts,
    getProductById,
    clearError,
  };
};
