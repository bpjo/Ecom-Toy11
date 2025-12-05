"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useProducts } from "@/hooks/useProducts";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import ProductCard from "@/components/ProductCard";

export default function SalePage() {
  const { products, loading, error, fetchProducts, clearError } = useProducts();
  const { totalItems } = useCart();
  const { getCount: getWishlistCount } = useWishlist();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <main className="min-h-screen bg-[#fff8f0] p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:justify-between md:items-start gap-4">
          <div>
            <Link href="/" className="text-blue-600 hover:underline mb-4 inline-block text-sm">
              ← Back to Home
            </Link>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Sale</h1>
            <p className="text-gray-600">Browse our amazing collection of toys</p>
          </div>

          {/* Quick Stats */}
          <div className="flex gap-4">
            <Link
              href="/cart"
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2"
            >
              🛒 Cart ({totalItems})
            </Link>
            <Link
              href="/wishlist"
              className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2"
            >
              ❤️ Wishlist ({getWishlistCount()})
            </Link>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 border-l-4 border-red-600 text-red-700 rounded flex justify-between items-center">
            <div>
              <p className="font-semibold">Error: {error}</p>
              <p className="text-sm mt-1">Failed to load products. Please try again.</p>
            </div>
            <button
              onClick={clearError}
              className="text-red-700 hover:text-red-900 text-xl font-bold"
            >
              ✕
            </button>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
              <p className="mt-4 text-gray-600">Loading products...</p>
            </div>
          </div>
        )}

        {/* Products Grid - 4 Column Layout */}
        {!loading && products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : !loading && products.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <p className="text-2xl mb-4">📦</p>
            <p className="text-xl text-gray-700 font-semibold">No products available</p>
            <p className="text-gray-600 mt-2">Please check back later</p>
          </div>
        ) : null}

        {/* Product Count Summary */}
        {!loading && products.length > 0 && (
          <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-6 rounded">
            <p className="text-gray-800">
              <span className="font-bold text-blue-600">{products.length}</span> product
              {products.length !== 1 ? "s" : ""} available
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
