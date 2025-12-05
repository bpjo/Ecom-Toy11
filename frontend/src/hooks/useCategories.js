/**
 * Custom Hook for Category Management
 * Handles fetching and caching categories
 */

"use client";

import { useState, useCallback, useEffect } from "react";
import { categoriesApi } from "@/lib/api/categoriesApi";

export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await categoriesApi.getAllCategories();
      setCategories(data);
      return data;
    } catch (err) {
      const errorMessage = err.message || "Failed to fetch categories";
      setError(errorMessage);
      console.error("Error fetching categories:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getCategoryBySlug = useCallback(async (slug) => {
    try {
      setLoading(true);
      setError(null);
      const data = await categoriesApi.getCategoryBySlug(slug);
      return data;
    } catch (err) {
      const errorMessage = err.message || "Failed to fetch category";
      setError(errorMessage);
      console.error("Error fetching category:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getCategoryById = useCallback(async (id) => {
    try {
      setLoading(true);
      setError(null);
      const data = await categoriesApi.getCategoryById(id);
      return data;
    } catch (err) {
      const errorMessage = err.message || "Failed to fetch category";
      setError(errorMessage);
      console.error("Error fetching category:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Fetch categories on mount
  useEffect(() => {
    fetchCategories();
  }, []);

  return {
    categories,
    loading,
    error,
    fetchCategories,
    getCategoryBySlug,
    getCategoryById,
    clearError,
  };
};
