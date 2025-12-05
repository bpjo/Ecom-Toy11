"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function OrdersPage() {
  const { user } = useSelector((state) => state.auth);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    if (!user || !user._id) {
      setLoading(false);
      return;
    }

    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:4000"}/api/orders/user/${user._id}?page=${currentPage}&limit=10`
        );
        
        if (!response.ok) {
          throw new Error("Failed to fetch orders");
        }

        const data = await response.json();
        setOrders(data.data?.orders || []);
        setTotalPages(data.data?.totalPages || 1);
      } catch (err) {
        setError(err.message || "Failed to load orders");
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, currentPage]);

  if (!user) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8 text-center">
          <h1 className="text-2xl font-semibold text-gray-800 mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-6">Please log in to view your orders.</p>
          <Link href="/profile" className="text-blue-600 hover:underline font-medium">
            Go to Login
          </Link>
        </div>
      </main>
    );
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "confirmed":
        return "bg-blue-100 text-blue-800";
      case "processing":
        return "bg-purple-100 text-purple-800";
      case "shipped":
        return "bg-indigo-100 text-indigo-800";
      case "delivered":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Your Orders</h1>
          <p className="text-gray-600 mb-6">View and track all your orders</p>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading your orders...</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-6">You haven't placed any orders yet.</p>
              <Link href="/shop" className="text-blue-600 hover:underline font-medium">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order._id}
                  className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        Order {order.orderId}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {new Date(order.orderDate).toLocaleDateString()}
                      </p>
                    </div>
                    <span
                      className={`px-4 py-2 rounded-lg font-semibold text-white text-sm ${getStatusBadge(
                        order.orderStatus
                      )}`}
                    >
                      {order.orderStatus?.charAt(0).toUpperCase() +
                        order.orderStatus?.slice(1)}
                    </span>
                  </div>

                  <div className="mb-4 pt-4 border-t border-gray-200 grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-gray-700">
                        <span className="font-semibold">Total:</span> $
                        {order.totalAmount?.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-700">
                        <span className="font-semibold">Items:</span> {order.items?.length || 0}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-700">
                        <span className="font-semibold">Payment:</span>{" "}
                        <span
                          className={`text-sm font-semibold ${
                            order.paymentStatus === "completed"
                              ? "text-green-600"
                              : "text-yellow-600"
                          }`}
                        >
                          {order.paymentStatus}
                        </span>
                      </p>
                    </div>
                  </div>

                  {order.items && order.items.length > 0 && (
                    <div className="mb-4 pt-4 border-t border-gray-200">
                      <p className="text-sm text-gray-600 font-semibold mb-2">Items:</p>
                      <div className="space-y-1">
                        {order.items.slice(0, 2).map((item, idx) => (
                          <p key={idx} className="text-sm text-gray-600">
                            {item.productName} (x{item.quantity})
                          </p>
                        ))}
                        {order.items.length > 2 && (
                          <p className="text-sm text-gray-600">
                            +{order.items.length - 2} more item(s)
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  <Link
                    href={`/order-confirmation/${order._id}`}
                    className="text-blue-600 hover:underline font-medium"
                  >
                    View Details →
                  </Link>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 pt-8 border-t border-gray-200 flex justify-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-2 rounded transition ${
                    currentPage === page
                      ? "bg-blue-600 text-white font-semibold"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Next
              </button>
            </div>
          )}

          <div className="mt-8 pt-8 border-t border-gray-200">
            <Link href="/profile" className="text-blue-600 hover:underline font-medium">
              ← Back to Profile
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
