"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

export default function ShopByAge() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const containerRef = useRef(null);

  const ageCategories = [
    {
      id: 1,
      name: "0-18 months",
      emoji: "🧸",
      color: "bg-white",
      borderColor: "border-yellow-400",
    },
    {
      id: 2,
      name: "18-36 months",
      emoji: "🎀",
      color: "bg-white",
      borderColor: "border-yellow-400",
    },
    {
      id: 3,
      name: "3-5 years",
      emoji: "⭐",
      color: "bg-white",
      borderColor: "border-yellow-400",
    },
    {
      id: 4,
      name: "5-7 years",
      emoji: "😎",
      color: "bg-white",
      borderColor: "border-yellow-400",
    },
    {
      id: 5,
      name: "7-9 years",
      emoji: "⭐",
      color: "bg-white",
      borderColor: "border-yellow-400",
    },
    {
      id: 6,
      name: "9-12 years",
      emoji: "🎮",
      color: "bg-white",
      borderColor: "border-yellow-400",
    },
    {
      id: 7,
      name: "12+ years",
      emoji: "🎯",
      color: "bg-white",
      borderColor: "border-yellow-400",
    },
  ];

  // Responsive items per view based on screen size
  const [itemsPerView, setItemsPerView] = useState(6);

  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(2);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(3);
      } else if (window.innerWidth < 1280) {
        setItemsPerView(4);
      } else {
        setItemsPerView(6);
      }
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  const maxIndex = Math.max(0, ageCategories.length - itemsPerView);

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

  const visibleItems = ageCategories.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <section className="w-full py-8 md:py-16 bg-yellow-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Title */}
        <h2 className="text-3xl md:text-5xl lg:text-7xl font-black text-center mb-6 md:mb-12 text-red-600">
          Shop By Age
        </h2>

        {/* Carousel Container */}
        <div className="relative px-2 md:px-0"
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleMouseDown}
          onTouchEnd={handleMouseUp}
          style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
        >
          {/* Items Grid */}
          <div className="flex gap-3 md:gap-6 justify-center">
            {visibleItems.map((category) => (
              <Link key={category.id} href={`/shop?age=${category.name}`}>
                <div
                  className={`${category.color} rounded-2xl md:rounded-3xl p-3 md:p-8 w-24 md:w-40 h-32 md:h-56 flex flex-col items-center justify-center cursor-pointer transform transition hover:scale-110 hover:shadow-xl border-4 ${category.borderColor}`}
                >
                  {/* Emoji */}
                  <div className="text-4xl md:text-8xl mb-1 md:mb-4">{category.emoji}</div>

                  {/* Age Label */}
                  <p className="text-center font-bold text-gray-800 text-xs md:text-sm line-clamp-2">
                    {category.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Previous Button - Now visible on mobile too */}
          {currentIndex > 0 && (
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-2 md:-translate-x-6 bg-white hover:bg-gray-100 rounded-full w-8 md:w-12 h-8 md:h-12 flex items-center justify-center transition shadow-lg border-2 border-red-600 z-10"
            >
              <span className="text-red-600 text-lg md:text-2xl font-bold">‹</span>
            </button>
          )}

          {/* Next Button - Now visible on mobile too */}
          {currentIndex < maxIndex && (
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-2 md:translate-x-6 bg-white hover:bg-gray-100 rounded-full w-8 md:w-12 h-8 md:h-12 flex items-center justify-center transition shadow-lg border-2 border-red-600 z-10"
            >
              <span className="text-red-600 text-lg md:text-2xl font-bold">›</span>
            </button>
          )}
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-center mt-6 md:mt-10 gap-4 md:gap-8">
          <div className="flex gap-1 md:gap-2">
            {ageCategories.map((_, index) => (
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
