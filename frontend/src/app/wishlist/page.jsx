"use client";

import { useState } from "react";
import Link from "next/link";
import { useWishlist } from "@/hooks/useWishlist";
import { useCart } from "@/hooks/useCart";

export default function WishlistPage() {
  const { items, removeItem, clear } = useWishlist();
  const { addItem } = useCart();
  const [removedItems, setRemovedItems] = useState(new Set());

  const handleRemoveFromWishlist = (productId, productName) => {
    removeItem(productId);
    setRemovedItems((prev) => new Set([...prev, productId]));
    setTimeout(() => {
      setRemovedItems((prev) => {
        const newSet = new Set(prev);
        newSet.delete(productId);
        return newSet;
      });
    }, 300);
  };

  const handleAddToCart = (product) => {
    addItem({
      _id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      images: product.images,
    });
    alert(`${product.name} added to cart!`);
  };

  const handleClearWishlist = () => {
    if (confirm("Are you sure you want to clear your entire wishlist?")) {
      clear();
    }
  };

  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 to-red-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:justify-between md:items-start gap-4">
          <div>
            <Link href="/shop" className="text-blue-600 hover:underline mb-4 inline-block text-sm">
              ← Back to Shop
            </Link>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">My Wishlist</h1>
            <p className="text-gray-600">Your favorite products</p>
          </div>

          <Link
            href="/shop"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition"
          >
            Continue Shopping
          </Link>
        </div>

        {/* Wishlist Content */}
        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Wishlist Items */}
            <div className="lg:col-span-2">
              {/* Action Buttons */}
              <div className="mb-6 flex gap-3">
                {items.length > 0 && (
                  <button
                    onClick={handleClearWishlist}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition"
                  >
                    Clear Wishlist
                  </button>
                )}
              </div>

              {/* Items List */}
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className={`bg-white rounded-lg shadow-lg p-4 flex gap-4 transition-all duration-300 ${
                      removedItems.has(item.id) ? "opacity-50 scale-95" : "opacity-100 scale-100"
                    }`}
                  >
                    {/* Product Image */}
                    <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-4xl">🎮</span>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="flex-grow">
                      <h3 className="font-bold text-gray-800 mb-1 text-lg">{item.name}</h3>
                      <p className="text-gray-600 text-sm mb-2">{item.category}</p>
                      {item.ageGroup && (
                        <p className="text-gray-500 text-xs mb-3">Age Group: {item.ageGroup}</p>
                      )}
                      <p className="text-xl font-bold text-indigo-600">₹{item.price}</p>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2 justify-center">
                      <button
                        onClick={() => handleAddToCart(item)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition whitespace-nowrap"
                      >
                        Add to Cart
                      </button>
                      <button
                        onClick={() => handleRemoveFromWishlist(item.id, item.name)}
                        className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg font-semibold transition"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Wishlist Summary */}
            <div className="bg-white rounded-lg shadow-lg p-6 h-fit sticky top-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Summary</h2>

              <div className="space-y-4">
                <div className="flex justify-between items-center border-b pb-4">
                  <span className="text-gray-700">Items in Wishlist:</span>
                  <span className="font-bold text-lg">{items.length}</span>
                </div>

                <div className="flex justify-between items-center border-b pb-4">
                  <span className="text-gray-700">Total Value:</span>
                  <span className="font-bold text-lg text-indigo-600">₹{totalPrice.toFixed(2)}</span>
                </div>

                <button
                  onClick={() => {
                    items.forEach((item) => handleAddToCart(item));
                    alert("All items added to cart!");
                  }}
                  className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg font-bold transition mt-6"
                >
                  Add All to Cart
                </button>

                <Link
                  href="/shop"
                  className="w-full block text-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-bold transition"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <p className="text-5xl mb-4">💔</p>
            <p className="text-2xl text-gray-700 font-semibold mb-2">Your wishlist is empty</p>
            <p className="text-gray-600 mb-6">Start adding your favorite products!</p>
            <Link
              href="/shop"
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold transition inline-block"
            >
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
