"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

export default function Navbar() {
  const router = useRouter();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const cartItemCount = useSelector((state) => state.cart?.totalItems || 0);
  const wishlistCount = useSelector((state) => state.wishlist?.items?.length || 0);
  const dropdownTimeoutRef = useRef(null);

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Categories data
  const categories = [
    {
      name: "Action Toys",
      icon: "🦸",
      slug: "action-toys-vehicles",
      subcategories: ["Superheroes", "Toy Guns", "Action Figures", "Vehicles"],
    },
    {
      name: "STEAM",
      icon: "🔬",
      slug: "steam",
      subcategories: ["Science Kits", "Engineering", "Robotics", "Coding"],
    },
    {
      name: "Art & Craft",
      icon: "🎨",
      slug: "art-craft",
      subcategories: ["Painting", "Drawing", "DIY Kits", "Modeling"],
    },
    {
      name: "Building & LEGO",
      icon: "🏗️",
      slug: "construction-building",
      subcategories: ["LEGO Sets", "Building Blocks", "Magnetic Tiles"],
    },
    {
      name: "Dolls & Roleplay",
      icon: "👧",
      slug: "dolls-roleplay",
      subcategories: ["Dolls", "Playsets", "Dress-Up"],
    },
    {
      name: "Games & Puzzles",
      icon: "🧩",
      slug: "games-puzzles",
      subcategories: ["Board Games", "Puzzles", "Card Games"],
    },
    {
      name: "Hot Wheels",
      icon: "🏎️",
      slug: "hot-wheels",
      subcategories: ["Car Collections", "Track Sets"],
    },
    {
      name: "Trending",
      icon: "🔥",
      slug: "trending-viral-products",
      subcategories: ["Viral Toys", "New Arrivals"],
    },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
    }
  };

  const handleDropdownEnter = (dropdown) => {
    clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdown(dropdown);
  };

  const handleDropdownLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 300);
  };

  // MOBILE LAYOUT
  if (isMobile) {
    return (
      <>
        {/* Mobile Top Navbar */}
        <nav className="fixed top-0 left-0 right-0 w-full bg-white border-b border-gray-200 z-40 md:hidden">
          <div className="flex items-center justify-between px-3 py-3 gap-2">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <img
                src="/whight logo.jpg"
                alt="World Toy Center"
                className="h-10 w-auto"
              />
            </Link>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex-1 max-w-xs">
              <div className="relative">
                <input
                  type="search"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border-0 px-3 py-2 text-xs focus:outline-none bg-gray-100"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-2 text-gray-500 text-sm"
                >
                  🔍
                </button>
              </div>
            </form>

            {/* Wishlist & Bag Icons */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <Link href="/wishlist" className="relative">
                <span className="text-xl">♥</span>
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <Link href="/cart" className="relative">
                <span className="text-xl">🛍</span>
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </nav>

        {/* Mobile Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 w-full bg-white border-t border-gray-200 z-40 md:hidden">
          <div className="flex items-center justify-around py-3">
            <Link
              href="/"
              className="flex flex-col items-center gap-1 text-xs text-gray-700 hover:text-red-600"
            >
              <span className="text-2xl">🏠</span>
              <span>Home</span>
            </Link>
            <button
              onClick={() => setActiveDropdown(activeDropdown === "category" ? null : "category")}
              className="flex flex-col items-center gap-1 text-xs text-gray-700 hover:text-red-600"
            >
              <span className="text-2xl">🏷️</span>
              <span>Categories</span>
            </button>
            <Link
              href="/orders"
              className="flex flex-col items-center gap-1 text-xs text-gray-700 hover:text-red-600"
            >
              <span className="text-2xl">📦</span>
              <span>Tracking</span>
            </Link>
            <Link
              href="/profile"
              className="flex flex-col items-center gap-1 text-xs text-gray-700 hover:text-red-600"
            >
              <span className="text-2xl">👤</span>
              <span>Profile</span>
            </Link>
          </div>
        </nav>

        {/* Mobile Category Drawer */}
        {activeDropdown === "category" && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden" onClick={() => setActiveDropdown(null)}>
            <div
              className="absolute bottom-16 left-0 right-0 bg-white rounded-t-3xl max-h-96 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4">
                <h3 className="font-bold text-lg mb-4">Categories</h3>
                <div className="grid grid-cols-3 gap-3">
                  {categories.map((cat, idx) => (
                    <Link
                      key={idx}
                      href={`/shop?category=${cat.slug}`}
                      onClick={() => setActiveDropdown(null)}
                      className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-yellow-100 transition"
                    >
                      <span className="text-3xl">{cat.icon}</span>
                      <span className="text-xs text-center font-medium text-gray-800">
                        {cat.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  // DESKTOP LAYOUT
  return (
    <nav className="hidden md:block w-full bg-white border-b border-gray-200 relative sticky top-0 z-40">
      <div className="w-full px-4 lg:px-8 py-2 sm:py-3">
        <div className="flex items-center justify-between gap-2 md:gap-4">
          {/* Logo & Category */}
          <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
            <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition flex-shrink-0">
              <img
                src="/whight logo.jpg"
                alt="World Toy Center"
                className="h-12 sm:h-14 md:h-16 w-auto"
              />
            </Link>
            <div className="flex items-center gap-2 md:gap-4 relative">
              {/* Category Mega Menu */}
              <div
                className="relative group"
                onMouseEnter={() => handleDropdownEnter("category")}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="text-gray-800 font-semibold hover:text-red-600 transition flex items-center gap-1 sm:gap-2 text-sm md:text-lg px-2 md:px-3 py-2 whitespace-nowrap">
                  Category ▼
                </button>

                {activeDropdown === "category" && (
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-96 bg-white rounded-b-2xl shadow-2xl border-t-4 border-red-600 mt-0 z-50">
                    <div className="p-6">
                      <h3 className="font-semibold text-gray-800 mb-4">Shop by Category</h3>
                      <div className="grid grid-cols-2 gap-4">
                        {categories.map((cat, idx) => (
                          <Link
                            key={idx}
                            href={`/shop?category=${cat.slug}`}
                            onClick={() => setActiveDropdown(null)}
                            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-red-50 transition"
                          >
                            <span className="text-2xl">{cat.icon}</span>
                            <div className="text-left flex-1">
                              <p className="text-sm font-medium text-gray-800">
                                {cat.name}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Brands Dropdown */}
              <div
                className="relative group"
                onMouseEnter={() => handleDropdownEnter("brands")}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="flex items-center space-x-1 text-gray-700 hover:text-red-600 font-medium transition-colors duration-200 text-sm md:text-lg px-2 md:px-3 py-2 whitespace-nowrap">
                  <span>Brands</span>
                  <svg className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>

              {/* Blog Link */}
              <Link href="/blog" className="text-gray-800 hover:text-red-600 transition flex items-center text-sm md:text-lg px-2 md:px-3 py-2 whitespace-nowrap">
                📝 Blog
              </Link>
            </div>
          </div>

          {/* Search & Right Links */}
          <div className="flex items-center gap-1 md:gap-3 flex-shrink-0">
            <form onSubmit={handleSearch} className="relative hidden sm:block">
              <input
                type="search"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-24 sm:w-32 md:w-40 rounded-full border-0 px-3 md:px-4 py-2 focus:outline-none text-xs sm:text-sm"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 text-gray-400 hover:text-gray-600 cursor-pointer text-sm"
              >
                🔍
              </button>
            </form>

            <div className="flex items-center gap-1 md:gap-2">
              <Link href="/profile" className="text-gray-800 hover:text-red-600 transition flex items-center gap-0.5 text-xs md:text-sm px-1.5 md:px-2 py-2 whitespace-nowrap">
                ♥ <span className="hidden sm:inline">Login</span>
              </Link>
              <Link href="/wishlist" className="text-gray-800 hover:text-red-600 transition flex items-center gap-0.5 text-xs md:text-sm px-1.5 md:px-2 py-2 whitespace-nowrap relative">
                ♥ <span className="hidden sm:inline">Wishlist</span>
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <Link href="/cart" className="text-gray-800 hover:text-red-600 transition flex items-center gap-0.5 text-xs md:text-sm px-1.5 md:px-2 py-2 whitespace-nowrap relative">
                🛍 <span className="hidden sm:inline">Bag</span>
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
