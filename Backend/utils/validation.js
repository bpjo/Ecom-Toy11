/**
 * Validation utilities for product creation and updates
 */

const { ObjectId } = require("mongodb");

/**
 * Validate MongoDB ObjectId
 * @param {string} id - ID to validate
 * @returns {boolean} - True if valid ObjectId
 */
const isValidObjectId = (id) => {
  return ObjectId.isValid(id) && String(new ObjectId(id)) === id;
};

const VALID_CATEGORIES = [
  "Action Toys",
  "Art & Craft",
  "Construction & Building",
  "Dolls & Roleplay",
  "Games & Puzzles",
];

const VALID_AGE_GROUPS = [
  "0-18 months",
  "18-36 months",
  "3-5 years",
  "5-7 years",
  "7-9 years",
  "9-12 years",
  "12+ years",
];

const VALID_BRANDS = [
  "LEGO",
  "Hasbro",
  "Mattel",
  "Fisher-Price",
  "Barbie",
  "Hot Wheels",
  "Disney",
  "Marvel",
  "Generic",
];

/**
 * Validate product data
 * @param {Object} data - Product data to validate
 * @returns {Object} - { isValid: boolean, errors: Array }
 */
const validateProductData = (data) => {
  const errors = [];

  // Name validation
  if (!data.name || typeof data.name !== "string" || data.name.trim().length === 0) {
    errors.push("Product name is required and must be a non-empty string");
  } else if (data.name.length < 3) {
    errors.push("Product name must be at least 3 characters long");
  } else if (data.name.length > 100) {
    errors.push("Product name cannot exceed 100 characters");
  }

  // Price validation
  if (data.price === undefined || data.price === null) {
    errors.push("Product price is required");
  } else if (typeof data.price !== "number" || data.price < 0) {
    errors.push("Price must be a non-negative number");
  }

  // Category validation
  if (!data.category || !VALID_CATEGORIES.includes(data.category)) {
    errors.push(
      `Category is required and must be one of: ${VALID_CATEGORIES.join(", ")}`
    );
  }

  // Age group validation
  if (!data.ageGroup || !VALID_AGE_GROUPS.includes(data.ageGroup)) {
    errors.push(
      `Age group is required and must be one of: ${VALID_AGE_GROUPS.join(", ")}`
    );
  }

  // Brand validation
  if (data.brand && !VALID_BRANDS.includes(data.brand)) {
    errors.push(
      `Brand must be one of: ${VALID_BRANDS.join(", ")}`
    );
  }

  // Stock validation
  if (data.stock === undefined || data.stock === null) {
    errors.push("Stock quantity is required");
  } else if (typeof data.stock !== "number" || data.stock < 0) {
    errors.push("Stock must be a non-negative number");
  }

  // Discount validation
  if (data.discount !== undefined && data.discount !== null) {
    if (typeof data.discount !== "number" || data.discount < 0 || data.discount > 100) {
      errors.push("Discount must be a number between 0 and 100");
    }
  }

  // Description validation (optional)
  if (data.description && typeof data.description !== "string") {
    errors.push("Description must be a string");
  } else if (data.description && data.description.length > 500) {
    errors.push("Description cannot exceed 500 characters");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

/**
 * Sanitize product data (remove unwanted fields)
 */
const sanitizeProductData = (data) => {
  return {
    name: data.name?.trim() || "",
    description: data.description?.trim() || "",
    price: Number(data.price) || 0,
    category: data.category || "",
    ageGroup: data.ageGroup || "",
    brand: data.brand || "Generic",
    stock: Number(data.stock) || 0,
    discount: Math.min(Math.max(Number(data.discount) || 0, 0), 100),
    image: data.image || null,
  };
};

module.exports = {
  isValidObjectId,
  validateProductData,
  sanitizeProductData,
  VALID_CATEGORIES,
  VALID_AGE_GROUPS,
  VALID_BRANDS,
};
