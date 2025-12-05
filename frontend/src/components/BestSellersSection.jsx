/**
 * Best Sellers Section Component
 * Displays a horizontal scrollable carousel of best seller products
 * Shown on the homepage below Shop by Category section
 */

"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from 'next/navigation';
import { bestSellersApi } from "@/lib/api/bestSellersApi";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import CartModal from "./CartModal";

export default function BestSellersSection() {
  const router = useRouter();
  const [bestSellers, setBestSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [showCartModal, setShowCartModal] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState(null);
  const scrollContainerRef = useRef(null);

  const { addItem } = useCart();
  const { toggle, isInWishlist } = useWishlist();

  useEffect(() => {
    fetchBestSellers();
  }, []);

  const fetchBestSellers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await bestSellersApi.getAllBestSellers();
      setBestSellers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error loading best sellers:", err);
      // Silently fail - just don't show the section if API fails
      setBestSellers([]);
      setError(null);
    } finally {
      setLoading(false);
    }
  };

  const checkScroll = () => {
    const container = scrollContainerRef.current;
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(container.scrollLeft < container.scrollWidth - container.clientWidth);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", checkScroll);
      checkScroll();
      return () => container.removeEventListener("scroll", checkScroll);
    }
  }, [bestSellers]);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = 400;
      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const handleAddToCart = async (product) => {
    try {
      setAddingToCart(true);
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      addItem({
        _id: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
      });
      
      setLastAddedItem(product);
      setShowCartModal(true);
    } catch (error) {
      console.error('Error adding to cart:', error);
      // You might want to show an error toast here
    } finally {
      setAddingToCart(false);
    }
  };

  const handleToggleFavorite = (product) => {
    toggle({
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      ageGroup: product.ageGroup,
    });
  };

  if (loading) {
    return (
      <section className="py-12 bg-yellow-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-black text-center mb-12 text-red-600">Our Best Sellers</h2>
          <p className="text-gray-600 mb-8">Loading...</p>
          <div className="flex gap-4 overflow-hidden">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-72 h-96 bg-gray-200 rounded-lg animate-pulse"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full py-6 md:py-12 bg-yellow-100 relative">
      <CartModal
        isOpen={showCartModal}
        onClose={() => setShowCartModal(false)}
        product={lastAddedItem}
      />
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-3xl md:text-5xl lg:text-7xl font-black text-center mb-4 md:mb-12 text-red-600">Our Best Sellers</h2>
          <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6">Top products loved by our customers</p>
          <Link
            href="/sale"
            className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 md:px-6 py-2 rounded-lg transition inline-block text-sm md:text-base"
          >
            View All
          </Link>
        </div>

        {/* Show placeholder when no products */}
        {bestSellers.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <p className="text-2xl mb-4">📦</p>
            <p className="text-xl text-gray-700 font-semibold">No best sellers available right now</p>
            <p className="text-gray-600 mt-2">Check back soon for our top picks!</p>
            <Link href="/shop" className="mt-4 inline-block text-blue-600 hover:underline">
              Browse all products
            </Link>
          </div>
        ) : (
          <>
          {/* Desktop View - Horizontal Scrolling */}
          <div className="hidden lg:block relative">
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-gray-100 shadow-lg p-2 rounded-full transition flex items-center justify-center"
              title="Scroll left"
            >
              <svg
                className="w-6 h-6 text-gray-800"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
          )}

          {/* Right Arrow */}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-gray-100 shadow-lg p-2 rounded-full transition flex items-center justify-center"
              title="Scroll right"
            >
              <svg
                className="w-6 h-6 text-gray-800"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          )}

          {/* Scrollable Products */}
          <div
            ref={scrollContainerRef}
            className="flex gap-3 md:gap-6 overflow-x-auto scroll-smooth pb-4 px-2 md:px-8"
            style={{ scrollBehavior: "smooth", scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {bestSellers.map((product) => {
              const isFavorited = isInWishlist(product._id);
              
              return (
                <div
                  key={product._id}
                  className="flex-shrink-0 w-48 md:w-72 bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
                  onClick={() => router.push('/shop')}
                >
                  {/* Product Image Container */}
                  <div className="relative bg-gradient-to-br from-blue-200 to-indigo-200 h-32 md:h-56 flex items-center justify-center overflow-hidden">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <span className="text-3xl md:text-5xl">🎮</span>
                    )}

                    {/* Favorite Button - Floating on Image */}
                    <button
                      onClick={() => handleToggleFavorite(product)}
                      className={`absolute top-2 right-2 md:top-3 md:right-3 rounded-full p-1 md:p-2 transition-all duration-200 ${
                        isFavorited
                          ? "bg-red-500 text-white shadow-lg scale-110"
                          : "bg-white bg-opacity-80 text-gray-600 hover:bg-red-100 hover:text-red-600"
                      }`}
                      title={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
                    >
                      {isFavorited ? (
                        <svg
                          className="w-4 h-4 md:w-6 md:h-6 fill-current"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                      ) : (
                        <svg
                          className="w-4 h-4 md:w-6 md:h-6 fill-current"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                      )}
                    </button>

                    {/* Best Seller Badge */}
                    <div className="absolute top-2 left-2 md:top-3 md:left-3 bg-red-600 text-white px-2 md:px-3 py-0.5 md:py-1 rounded-full text-xs font-bold">
                      {product.bestSellerBadge || "Best Seller"}
                    </div>

                    {/* Discount Badge */}
                    {product.discount > 0 && (
                      <div className="absolute bottom-2 left-2 md:bottom-3 md:left-3 bg-orange-500 text-white px-1.5 md:px-2 py-0.5 md:py-1 rounded text-xs font-bold">
                        -{product.discount}%
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="p-4 flex flex-col h-full">
                    <h3 className="font-bold text-gray-800 mb-1 line-clamp-2 text-sm group-hover:text-red-600 transition">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-xs mb-1">{product.category}</p>

                    {product.ageGroup && (
                      <p className="text-gray-500 text-xs mb-3">Age: {product.ageGroup}</p>
                    )}

                    {/* Stock Status */}
                    <div className="mb-3 flex-grow">
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded inline-block ${
                          product.stock > 0
                            ? product.stock > 20
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                      </span>
                    </div>

                    {/* Price and Action */}
                    <div className="flex justify-between items-end gap-2">
                      <div>
                        <p className="text-lg font-bold text-red-600">₹{product.price}</p>
                        {product.discount > 0 && (
                          <p className="text-xs text-gray-500 line-through">
                            ₹{(product.price / (1 - product.discount / 100)).toFixed(0)}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(product);
                        }}
                        disabled={product.stock === 0 || addingToCart}
                        className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 whitespace-nowrap flex items-center justify-center min-w-[80px] ${
                          product.stock > 0
                            ? addingToCart
                              ? 'bg-gray-400 cursor-wait'
                              : 'bg-red-600 hover:bg-red-700 text-white cursor-pointer hover:shadow-md'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        {addingToCart ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Adding
                          </>
                        ) : (
                          'Add to Cart'
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet View - Grid */}
        <div className="lg:hidden grid grid-cols-3 gap-3 md:gap-6">
          {bestSellers.map((product) => {
            const isFavorited = isInWishlist(product._id);
            
            return (
              <div
                key={product._id}
                className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
                onClick={() => router.push('/shop')}
              >
                {/* Product Image Container */}
                <div className="relative bg-gradient-to-br from-blue-200 to-indigo-200 h-24 md:h-40 flex items-center justify-center overflow-hidden">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <span className="text-2xl md:text-4xl">🎮</span>
                  )}

                  {/* Favorite Button */}
                  <button
                    onClick={() => handleToggleFavorite(product)}
                    className={`absolute top-1 right-1 md:top-2 md:right-2 rounded-full p-1 transition-all duration-200 ${
                      isFavorited
                        ? "bg-red-500 text-white shadow-lg scale-110"
                        : "bg-white bg-opacity-80 text-gray-600 hover:bg-red-100 hover:text-red-600"
                    }`}
                    title={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
                  >
                    {isFavorited ? (
                      <svg className="w-3 h-3 md:w-4 md:h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    ) : (
                      <svg className="w-3 h-3 md:w-4 md:h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    )}
                  </button>

                  {/* Best Seller Badge */}
                  <div className="absolute top-1 left-1 md:top-2 md:left-2 bg-red-600 text-white px-1.5 md:px-2 py-0.5 rounded-full text-xs font-bold">
                    Sale
                  </div>

                  {/* Discount Badge */}
                  {product.discount > 0 && (
                    <div className="absolute bottom-1 left-1 md:bottom-2 md:left-2 bg-orange-500 text-white px-1 py-0.5 rounded text-xs font-bold">
                      -{product.discount}%
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-2 md:p-3 flex flex-col h-full">
                  <h3 className="font-bold text-gray-800 mb-0.5 line-clamp-1 text-xs md:text-sm group-hover:text-red-600 transition">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-xs mb-1 line-clamp-1">{product.category}</p>

                  {/* Stock Status */}
                  <div className="mb-2 flex-grow">
                    <span
                      className={`text-xs font-semibold px-1.5 py-0.5 rounded inline-block ${
                        product.stock > 0
                          ? product.stock > 20
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {product.stock > 0 ? "In stock" : "Out"}
                    </span>
                  </div>

                  {/* Price and Action */}
                  <div className="space-y-1">
                    <p className="text-sm md:text-base font-bold text-red-600">₹{product.price}</p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(product);
                      }}
                      disabled={product.stock === 0 || addingToCart}
                      className={`w-full px-2 py-1.5 rounded text-xs font-semibold transition-all duration-200 ${
                        product.stock > 0
                          ? addingToCart
                            ? 'bg-gray-400 cursor-wait'
                            : 'bg-red-600 hover:bg-red-700 text-white cursor-pointer hover:shadow-md'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      {addingToCart ? 'Adding...' : 'Add'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
          </>
        )}
      </div>

      {/* Hide scrollbar styles */}
      <style>{`
        .scroll-smooth::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
