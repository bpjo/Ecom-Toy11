"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { productApi } from "@/lib/api/productApi";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import ProductCard from "@/components/ProductCard";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const { addItem } = useCart();
  const { toggle } = useWishlist();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({});

  // Filter state
  const [filters, setFilters] = useState({
    search: searchParams.get("q") || "",
    category: searchParams.get("category") || "",
    ageGroup: searchParams.get("ageGroup") || "",
    brand: searchParams.get("brand") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    inStock: searchParams.get("inStock") || "",
    sort: searchParams.get("sort") || "-createdAt",
    page: parseInt(searchParams.get("page") || "1"),
    limit: 12,
  });

  // Filter options
  const categories = [
    "Action Toys & Vehicles",
    "Art & Craft",
    "Construction & Building",
    "Dolls & Roleplay",
    "Games & Puzzles",
  ];

  const ageGroups = [
    "0-18 months",
    "18-36 months",
    "3-5 years",
    "5-7 years",
    "7-9 years",
    "9-12 years",
    "12+ years",
  ];

  const brands = ["LEGO", "Hasbro", "Mattel", "Fisher-Price", "Barbie", "Hot Wheels", "Disney", "Marvel"];

  const sortOptions = [
    { value: "-createdAt", label: "Newest" },
    { value: "price", label: "Price: Low to High" },
    { value: "-price", label: "Price: High to Low" },
    { value: "-ratingAverage", label: "Best Rated" },
    { value: "name", label: "Name: A to Z" },
  ];

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await productApi.getAllProducts(filters);

      if (data.products) {
        setProducts(data.products);
        setPagination(data.pagination);
      } else {
        setProducts(data);
      }
    } catch (err) {
      setError(err.message || "Failed to fetch products");
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (filterName, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: value,
      page: 1, // Reset to page 1 when filter changes
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      search: "",
      category: "",
      ageGroup: "",
      brand: "",
      minPrice: "",
      maxPrice: "",
      inStock: "",
      sort: "-createdAt",
      page: 1,
      limit: 12,
    });
  };

  const activeFiltersCount = [
    filters.search,
    filters.category,
    filters.ageGroup,
    filters.brand,
    filters.minPrice,
    filters.maxPrice,
    filters.inStock,
  ].filter(Boolean).length;

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-2 text-sm">
          <Link href="/" className="text-blue-600 hover:text-blue-700">
            Home
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600 font-semibold">Search</span>
          {filters.search && <span className="text-gray-600">: "{filters.search}"</span>}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Search Products</h1>
        <p className="text-gray-600 mb-8">
          {pagination.total ? `Showing ${products.length} of ${pagination.total} products` : "Enter search criteria"}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              {/* Search Bar */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Search</label>
                <input
                  type="text"
                  placeholder="Product name..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange("search", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600 text-sm"
                />
              </div>

              {/* Category Filter */}
              <div className="mb-6 pb-6 border-b">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Category</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      value=""
                      checked={filters.category === ""}
                      onChange={(e) => handleFilterChange("category", e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm text-gray-700">All Categories</span>
                  </label>
                  {categories.map((cat) => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value={cat}
                        checked={filters.category === cat}
                        onChange={(e) => handleFilterChange("category", e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm text-gray-700">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Age Group Filter */}
              <div className="mb-6 pb-6 border-b">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Age Group</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="ageGroup"
                      value=""
                      checked={filters.ageGroup === ""}
                      onChange={(e) => handleFilterChange("ageGroup", e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm text-gray-700">All Ages</span>
                  </label>
                  {ageGroups.map((age) => (
                    <label key={age} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="ageGroup"
                        value={age}
                        checked={filters.ageGroup === age}
                        onChange={(e) => handleFilterChange("ageGroup", e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm text-gray-700">{age}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brand Filter */}
              <div className="mb-6 pb-6 border-b">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Brand</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="brand"
                      value=""
                      checked={filters.brand === ""}
                      onChange={(e) => handleFilterChange("brand", e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm text-gray-700">All Brands</span>
                  </label>
                  {brands.map((brand) => (
                    <label key={brand} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="brand"
                        value={brand}
                        checked={filters.brand === brand}
                        onChange={(e) => handleFilterChange("brand", e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm text-gray-700">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-6 pb-6 border-b">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Price Range</label>
                <div className="space-y-2">
                  <input
                    type="number"
                    placeholder="Min Price"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange("minPrice", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600 text-sm"
                  />
                  <input
                    type="number"
                    placeholder="Max Price"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600 text-sm"
                  />
                </div>
              </div>

              {/* Stock Filter */}
              <div className="mb-6 pb-6 border-b">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.inStock === "true"}
                    onChange={(e) => handleFilterChange("inStock", e.target.checked ? "true" : "")}
                    className="w-4 h-4"
                  />
                  <span className="text-sm font-semibold text-gray-700">In Stock Only</span>
                </label>
              </div>

              {/* Clear Filters */}
              {activeFiltersCount > 0 && (
                <button
                  onClick={handleClearFilters}
                  className="w-full text-red-600 hover:text-red-700 font-semibold text-sm transition py-2"
                >
                  Clear Filters ({activeFiltersCount})
                </button>
              )}
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Sort and Results Info */}
            <div className="bg-white rounded-lg shadow-md p-4 mb-6 flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-700">
                  {products.length === 0 ? "No products found" : `${products.length} products`}
                  {pagination.total && ` of ${pagination.total} total`}
                </p>
              </div>
              <select
                value={filters.sort}
                onChange={(e) => handleFilterChange("sort", e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600 text-sm"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mb-4"></div>
                <p className="text-gray-600">Searching products...</p>
              </div>
            )}

            {/* Products Grid */}
            {!loading && products.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}

            {/* Empty State */}
            {!loading && products.length === 0 && (
              <div className="text-center py-12">
                <p className="text-2xl mb-4">🔍</p>
                <h3 className="text-xl font-bold text-gray-800 mb-2">No Products Found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your search or filters</p>
                <button
                  onClick={handleClearFilters}
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {!loading && pagination.pages && pagination.pages > 1 && (
              <div className="bg-white rounded-lg shadow-md p-6 flex justify-center gap-2">
                {pagination.page > 1 && (
                  <button
                    onClick={() => handleFilterChange("page", pagination.page - 1)}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-semibold"
                  >
                    ← Previous
                  </button>
                )}

                {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => handleFilterChange("page", page)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                      pagination.page === page
                        ? "bg-red-600 text-white"
                        : "border border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                {pagination.page < pagination.pages && (
                  <button
                    onClick={() => handleFilterChange("page", pagination.page + 1)}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-semibold"
                  >
                    Next →
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
