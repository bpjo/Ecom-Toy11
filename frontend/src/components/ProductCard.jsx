/**
 * Product Card Component
 * Reusable card for displaying products with cart and wishlist functionality
 */

"use client";

import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { toggle, isInWishlist } = useWishlist();

  const isFavorited = isInWishlist(product._id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem({
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      images: product.images,
    });
    alert(`${product.name} added to cart!`);
  };

  const handleToggleFavorite = (e) => {
    e.preventDefault();
    toggle({
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      images: product.images,
      category: product.category,
      ageGroup: product.ageGroup,
    });
  };

  const productLink = `/product/${product._id}`;

  return (
    <Link href={productLink}>
      <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full cursor-pointer">
        {/* Product Image Container */}
        <div className="relative bg-gradient-to-br from-blue-200 to-indigo-200 h-48 flex items-center justify-center overflow-hidden group">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <span className="text-5xl">🎮</span>
          )}

          {/* Favorite Button - Floating on Image */}
          <button
            onClick={handleToggleFavorite}
            className={`absolute top-3 right-3 rounded-full p-2 transition-all duration-200 ${
              isFavorited
                ? "bg-red-500 text-white shadow-lg scale-110"
                : "bg-white bg-opacity-80 text-gray-600 hover:bg-red-100 hover:text-red-600"
            }`}
            title={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
          >
            {isFavorited ? (
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            ) : (
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            )}
          </button>

          {/* Discount Badge */}
          {product.discount > 0 && (
            <div className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
              -{product.discount}%
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="font-bold text-gray-800 mb-1 line-clamp-2 text-sm">{product.name}</h3>
          <p className="text-gray-600 text-xs mb-1">{product.category}</p>

          {product.ageGroup && (
            <p className="text-gray-500 text-xs mb-3 text-opacity-75">Age: {product.ageGroup}</p>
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
              <p className="text-lg font-bold text-indigo-600">₹{product.price}</p>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all duration-200 ${
                product.stock > 0
                  ? "bg-red-600 hover:bg-red-700 text-white cursor-pointer hover:shadow-md"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
