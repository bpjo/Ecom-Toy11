"use client";

import { useSelector, useDispatch } from "react-redux";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { removeFromCart, updateQuantity, clearCart } from "@/redux/slices/cartSlice";

export default function CartPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { items, totalPrice } = useSelector((state) => state.cart);

  const handleRemoveItem = (itemId) => {
    dispatch(removeFromCart({ id: itemId }));
  };

  const handleUpdateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      handleRemoveItem(itemId);
      return;
    }
    dispatch(updateQuantity({ id: itemId, quantity: newQuantity }));
  };

  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear your entire cart?")) {
      dispatch(clearCart());
    }
  };

  const handleCheckout = () => {
    if (items.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    router.push("/checkout");
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = subtotal > 500 ? 0 : 50;
  const taxRate = 0.18;
  const tax = subtotal * taxRate;
  const total = subtotal + shippingCost + tax;

  if (items.length === 0) {
    return (
      <main style={{ backgroundColor: "#FFF8B4" }} className="min-h-screen md:pt-40">
        {/* Breadcrumb */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <Link href="/" className="text-blue-600 hover:text-blue-700 text-sm font-semibold">
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {/* Empty Cart Message */}
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-8">Looks like you haven't added any items yet.</p>
          <Link
            href="/shop"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition"
          >
            Start Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main style={{ backgroundColor: "#FFF8B4" }} className="min-h-screen md:pt-40">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-2">
          <Link href="/" className="text-blue-600 hover:text-blue-700">
            Home
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600 font-semibold">Shopping Cart</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-red-600 mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              {/* Header */}
              <div className="bg-gray-50 px-6 py-4 border-b flex justify-between items-center">
                <h2 className="font-bold text-gray-800">Items ({items.length})</h2>
                <button
                  onClick={handleClearCart}
                  className="text-red-600 hover:text-red-700 text-sm font-semibold transition"
                >
                  Clear Cart
                </button>
              </div>

              {/* Items List */}
              <div className="divide-y">
                {items.map((item, index) => {
                  // Use item.id (from Redux) first, then item._id (from API), then fallback to index
                  const uniqueKey = item.id || item._id || `item-${index}`;
                  return (
                    <div key={uniqueKey} className="px-6 py-6 flex gap-4 hover:bg-gray-50 transition">
                    {/* Product Image */}
                    <div className="flex-shrink-0 w-24 h-24 bg-gray-100 rounded-lg overflow-hidden">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl">
                          🎮
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="flex-grow">
                      <Link href={`/product/${item.slug || item._id}`}>
                        <h3 className="font-bold text-gray-800 hover:text-red-600 transition">
                          {item.name}
                        </h3>
                      </Link>
                      <p className="text-gray-600 text-sm mt-1">Price: ₹{item.price}</p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3 mt-4">
                        <button
                          onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}
                          className="w-8 h-8 rounded border border-gray-300 hover:border-red-600 hover:text-red-600 transition flex items-center justify-center"
                        >
                          −
                        </button>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) =>
                            handleUpdateQuantity(item._id, parseInt(e.target.value) || 1)
                          }
                          className="w-12 h-8 border border-gray-300 rounded text-center focus:outline-none focus:border-red-600"
                        />
                        <button
                          onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
                          className="w-8 h-8 rounded border border-gray-300 hover:border-red-600 hover:text-red-600 transition flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Price & Remove */}
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => handleRemoveItem(item._id)}
                        className="text-red-600 hover:text-red-700 font-semibold transition text-sm"
                      >
                        Remove
                      </button>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Subtotal</p>
                        <p className="text-lg font-bold text-gray-800">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                  );
                })}
              </div>
            </div>

            {/* Continue Shopping */}
            <div className="mt-6">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>

              {/* Summary Items */}
              <div className="space-y-3 pb-4 border-b">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal:</span>
                  <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Tax (18%):</span>
                  <span className="font-semibold">₹{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping:</span>
                  <span className="font-semibold">
                    {shippingCost === 0 ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      `₹${shippingCost}`
                    )}
                  </span>
                </div>
              </div>

              {/* Free Shipping Info */}
              {shippingCost > 0 && (
                <p className="text-xs text-gray-500 mt-3 mb-4">
                  🎉 Free shipping on orders over ₹500
                </p>
              )}

              {/* Total */}
              <div className="mt-4 mb-6 pt-4 border-t">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-gray-800">Total:</span>
                  <span className="text-2xl font-bold text-red-600">₹{total.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-bold transition mb-3"
              >
                Proceed to Checkout
              </button>

              {/* Continue Shopping Button */}
              <Link
                href="/shop"
                className="w-full block text-center bg-gray-100 hover:bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold transition"
              >
                Continue Shopping
              </Link>

              {/* Payment Methods */}
              <div className="mt-6 pt-4 border-t">
                <p className="text-xs text-gray-600 font-semibold mb-3">WE ACCEPT</p>
                <div className="flex gap-2 flex-wrap">
                  <div className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-700 font-semibold">
                    💳 Credit Card
                  </div>
                  <div className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-700 font-semibold">
                    🏦 Debit Card
                  </div>
                  <div className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-700 font-semibold">
                    📱 UPI
                  </div>
                  <div className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-700 font-semibold">
                    💰 Wallets
                  </div>
                </div>
              </div>

              {/* Security Badge */}
              <div className="mt-6 pt-4 border-t text-center">
                <p className="text-xs text-gray-600">🔒 Secure checkout</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
