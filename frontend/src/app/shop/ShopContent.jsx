"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useProducts } from "@/hooks/useProducts";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import ProductCard from "@/components/ProductCard";

export default function ShopContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const age = searchParams.get("age");
  const brand = searchParams.get("brand");
  
  const { products, loading, error, fetchProducts, clearError } = useProducts();
  const { totalItems } = useCart();
  const { getCount: getWishlistCount } = useWishlist();
  
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Filter products based on query parameters
  useEffect(() => {
    let filtered = products;

    if (category) {
      filtered = filtered.filter((product) => 
        product.category?.toLowerCase().includes(category.toLowerCase().replace(/-/g, " "))
      );
    }

    if (age) {
      filtered = filtered.filter((product) =>
        product.ageGroup?.toLowerCase().includes(age.toLowerCase())
      );
    }

    if (brand) {
      filtered = filtered.filter((product) =>
        product.brand?.toLowerCase().includes(brand.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [products, category, age, brand]);

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  if (error) {
    return (
      <div className="text-red-500 p-4">
        Error: {error}
        <button onClick={clearError} className="ml-2 text-blue-500">
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FFF8B4" }}>
      <div className="container mx-auto px-4 py-8 pt-20">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-red-600">Shop</h1>
        <div className="flex space-x-4">
          <Link href="/wishlist" className="relative">
            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
              {getWishlistCount()}
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </Link>
          <Link href="/cart" className="relative">
            <span className="absolute -top-2 -right-2 bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
              {totalItems}
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-700">No products found</h3>
          <p className="mt-2 text-gray-500">
            Try adjusting your search or filter to find what you're looking for.
          </p>
          <Link
            href="/shop"
            className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Clear filters
          </Link>
        </div>
      )}
      </div>
    </div>
  );
}
