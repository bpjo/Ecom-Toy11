"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { categoriesApi } from "@/lib/api/categoriesApi";

export default function ShopByCategory() {
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(5);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(3);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else if (window.innerWidth < 1280) {
        setItemsPerView(3);
      } else {
        setItemsPerView(5);
      }
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log("📥 Fetching categories from API...");
        const data = await categoriesApi.getAllCategories();
        console.log("✅ Categories fetched successfully:", data);
        if (data && data.length > 0) {
          setCategories(data);
        } else {
          console.warn("⚠️ No categories returned from API");
          setError("No categories available");
          setCategories([]);
        }
      } catch (err) {
        console.error("❌ Error fetching categories:", err);
        setError(`Failed to load categories: ${err.message}`);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const maxIndex = Math.max(0, categories.length - itemsPerView);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1 > maxIndex ? maxIndex : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 < 0 ? 0 : prev - 1));
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStart(e.clientX || e.touches?.[0].clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
  };

  const handleMouseUp = (e) => {
    if (!isDragging) return;
    setIsDragging(false);
    const dragEnd = e.clientX || e.changedTouches?.[0].clientX;
    const difference = dragStart - dragEnd;

    // If dragged more than 50px, trigger slide
    if (Math.abs(difference) > 50) {
      if (difference > 0) {
        nextSlide(); // Drag left, show next
      } else {
        prevSlide(); // Drag right, show previous
      }
    }
  };

  const visibleItems = categories.slice(currentIndex, currentIndex + itemsPerView);

  if (loading) {
    return (
      <section className="py-16 bg-yellow-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-600">Loading categories...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 bg-yellow-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-red-600 font-semibold">⚠️ {error}</p>
          <p className="text-gray-600 text-sm mt-2">Please check your connection and refresh the page</p>
        </div>
      </section>
    );
  }

  if (!categories || categories.length === 0) {
    return (
      <section className="py-16 bg-yellow-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-600">No categories available</p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full py-8 md:py-16 bg-yellow-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Title */}
        <h2 className="text-3xl md:text-5xl lg:text-7xl font-black text-center mb-6 md:mb-12 text-red-600">
          Shop By Category
        </h2>

        {/* Carousel Container */}
        <div className="relative"
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleMouseDown}
          onTouchEnd={handleMouseUp}
          style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
        >
          {/* Left Navigation Button */}
          {currentIndex > 0 && (
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-8 md:-translate-x-10 bg-white hover:bg-red-50 rounded-full w-8 md:w-12 h-8 md:h-12 flex items-center justify-center transition shadow-lg border-2 border-red-600 z-10"
              aria-label="Scroll left"
            >
              <span className="text-red-600 text-lg md:text-2xl font-bold">‹</span>
            </button>
          )}

          {/* Items Grid */}
          <div className="px-12 md:px-16">
            <div className="flex gap-3 md:gap-6 justify-center">
              {visibleItems.map((category) => {
                const categorySlug = category.slug || category.name.toLowerCase().replace(/\s+/g, "-");
                const categoryColor = category.color || "#FFE5B4";
                
                return (
                  <div
                    key={category._id}
                    onClick={() => router.push('/shop')}
                    style={{ backgroundColor: categoryColor }}
                    className="rounded-2xl md:rounded-3xl p-3 md:p-6 w-32 md:w-56 h-40 md:h-72 flex flex-col items-center justify-center cursor-pointer transform transition hover:scale-110 hover:shadow-xl border-4 border-yellow-300 flex-shrink-0"
                  >
                    {/* Image */}
                    {category.image && (
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-20 md:w-40 h-20 md:h-40 object-cover rounded-lg mb-1 md:mb-3"
                      />
                    )}

                    {/* Category Label */}
                    <p className="text-center font-bold text-gray-800 text-xs md:text-sm mb-1 md:mb-2 line-clamp-2">
                      {category.name}
                    </p>

                    {/* Description */}
                    {category.description && (
                      <p className="text-center text-gray-700 text-xs line-clamp-1 md:line-clamp-2 hidden md:block">
                        {category.description}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Navigation Button */}
          {currentIndex < maxIndex && (
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-8 md:translate-x-10 bg-white hover:bg-red-50 rounded-full w-8 md:w-12 h-8 md:h-12 flex items-center justify-center transition shadow-lg border-2 border-red-600 z-10"
              aria-label="Scroll right"
            >
              <span className="text-red-600 text-lg md:text-2xl font-bold">›</span>
            </button>
          )}
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-center mt-6 md:mt-10 gap-4 md:gap-8">
          <div className="flex gap-1 md:gap-2">
            {categories.map((_, index) => (
              <button
                key={index}
                onClick={() =>
                  setCurrentIndex(Math.min(index, maxIndex))
                }
                className={`rounded-full transition ${
                  index >= currentIndex && index < currentIndex + itemsPerView
                    ? "bg-red-600 w-3 md:w-4 h-3 md:h-4"
                    : "bg-gray-300 w-1.5 md:w-2 h-1.5 md:h-2 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
