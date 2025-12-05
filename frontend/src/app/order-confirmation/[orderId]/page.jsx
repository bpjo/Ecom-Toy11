"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { ordersApi } from "@/lib/api/ordersApi";

export default function OrderConfirmationPage({ params }) {
  const { orderId } = use(params);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const data = await ordersApi.getOrderById(orderId);
      setOrder(data);
    } catch (err) {
      setError(err.message || "Failed to load order");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mb-4"></div>
          <p className="text-gray-600">Loading order details...</p>
        </div>
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-700 font-semibold mb-4">Oops!</p>
          <p className="text-gray-600 mb-6">{error || "Order not found"}</p>
          <Link href="/" className="text-blue-600 hover:text-blue-700 font-semibold">
            ← Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const statusColors = {
    pending: "bg-yellow-50 text-yellow-800 border-yellow-200",
    confirmed: "bg-blue-50 text-blue-800 border-blue-200",
    processing: "bg-purple-50 text-purple-800 border-purple-200",
    shipped: "bg-indigo-50 text-indigo-800 border-indigo-200",
    delivered: "bg-green-50 text-green-800 border-green-200",
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Success Banner */}
      <div className="bg-green-50 border-b-4 border-green-600 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-3xl font-bold text-green-800 mb-2">Order Confirmed!</h1>
          <p className="text-green-700">Thank you for your purchase</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Order Information */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Header */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-6 pb-6 border-b">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Order #{order.orderId}</h2>
                  <p className="text-gray-600 text-sm mt-1">
                    {new Date(order.orderDate).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <div className={`px-4 py-2 rounded-lg border ${statusColors[order.orderStatus] || "bg-gray-50"}`}>
                  <p className="font-semibold text-sm capitalize">{order.orderStatus}</p>
                </div>
              </div>

              {/* Customer Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3">Shipping Address</h3>
                  <p className="text-gray-700 font-semibold">{order.customerName}</p>
                  <p className="text-gray-600">{order.shippingAddress.addressLine1}</p>
                  {order.shippingAddress.addressLine2 && (
                    <p className="text-gray-600">{order.shippingAddress.addressLine2}</p>
                  )}
                  <p className="text-gray-600">
                    {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.pincode}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 mb-3">Contact Information</h3>
                  <p className="text-gray-600">Email: {order.customerEmail}</p>
                  <p className="text-gray-600">Phone: {order.customerPhone}</p>
                  <p className="text-gray-600 mt-2">
                    Payment Method:{" "}
                    <span className="font-semibold capitalize">
                      {order.paymentMethod.replace("-", " ")}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Order Items</h2>
              <div className="divide-y">
                {order.items.map((item, idx) => (
                  <div key={idx} className="py-4 flex gap-4">
                    <div className="flex-shrink-0 w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                      {item.productImage ? (
                        <img
                          src={item.productImage}
                          alt={item.productName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl">
                          🎮
                        </div>
                      )}
                    </div>
                    <div className="flex-grow">
                      <p className="font-semibold text-gray-800">{item.productName}</p>
                      <p className="text-gray-600 text-sm">Quantity: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-600 text-sm">₹{item.productPrice}</p>
                      <p className="font-bold text-gray-800">₹{item.subtotal.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <Link
                href="/shop"
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-bold text-center transition"
              >
                Continue Shopping
              </Link>
              <Link
                href="/"
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-lg font-bold text-center transition"
              >
                Back to Home
              </Link>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Order Summary</h2>

              <div className="space-y-3 pb-4 border-b">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal:</span>
                  <span className="font-semibold">₹{order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Tax (18%):</span>
                  <span className="font-semibold">₹{order.taxAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping:</span>
                  <span className="font-semibold">
                    {order.shippingCost === 0 ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      `₹${order.shippingCost}`
                    )}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-800">Total:</span>
                  <span className="text-2xl font-bold text-red-600">₹{order.totalAmount.toFixed(2)}</span>
                </div>
              </div>

              {/* Estimated Delivery */}
              <div className="mt-6 pt-4 border-t">
                <h3 className="font-semibold text-gray-800 mb-2">Estimated Delivery</h3>
                <p className="text-gray-600 text-sm">
                  {order.estimatedDeliveryDate
                    ? new Date(order.estimatedDeliveryDate).toLocaleDateString("en-IN")
                    : "5-7 business days"}
                </p>
              </div>

              {/* Tracking */}
              {order.trackingNumber && (
                <div className="mt-4 pt-4 border-t">
                  <h3 className="font-semibold text-gray-800 mb-2">Tracking Number</h3>
                  <p className="text-gray-600 font-mono">{order.trackingNumber}</p>
                </div>
              )}

              {/* Next Steps */}
              <div className="mt-6 pt-4 border-t">
                <h3 className="font-semibold text-gray-800 mb-3">What's Next?</h3>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex gap-2">
                    <span>✓</span>
                    <span>Order Confirmed</span>
                  </li>
                  <li className="flex gap-2">
                    <span>→</span>
                    <span>Payment Processing</span>
                  </li>
                  <li className="flex gap-2">
                    <span>→</span>
                    <span>Items Packed</span>
                  </li>
                  <li className="flex gap-2">
                    <span>→</span>
                    <span>Shipped</span>
                  </li>
                  <li className="flex gap-2">
                    <span>→</span>
                    <span>Delivered</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Email Confirmation */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
          <p className="text-blue-800">
            A confirmation email has been sent to <span className="font-semibold">{order.customerEmail}</span>
          </p>
        </div>
      </div>
    </main>
  );
}
