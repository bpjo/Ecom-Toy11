// "use client";

// import { useState, useEffect } from "react";
// import Link from "next/link";

// export default function HeaderCarousel() {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [autoPlay, setAutoPlay] = useState(true);

//   const slides = [
//     {
//       id: 1,
//       title: "RIDE-ON FEST",
//       subtitle: "UPTO",
//       discount: "60% OFF",
//       tagline: "Amazing collection of ride-on toys",
//       image: "🚙",
//       colors: "from-gray-100 to-gray-200",
//     },
//     {
//       id: 2,
//       title: "LITTLE HEROES, BIG IMAGINATIONS!",
//       subtitle: "UPTO",
//       discount: "50% OFF",
//       tagline: "Explore endless fun and creativity",
//       image: "👜",
//       colors: "from-yellow-100 to-pink-100",
//     },
//     {
//       id: 3,
//       title: "BUILDING BLOCKS BONANZA",
//       subtitle: "UPTO",
//       discount: "45% OFF",
//       tagline: "Construct your dreams with LEGO and more",
//       image: "🧱",
//       colors: "from-blue-100 to-purple-100",
//     },
//     {
//       id: 4,
//       title: "DOLL PARADISE",
//       subtitle: "UPTO",
//       discount: "55% OFF",
//       tagline: "Perfect dolls and playsets for every age",
//       image: "👸",
//       colors: "from-pink-100 to-red-100",
//     },
//   ];

//   useEffect(() => {
//     if (!autoPlay) return;

//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % slides.length);
//     }, 5000);

//     return () => clearInterval(interval);
//   }, [autoPlay, slides.length]);

//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % slides.length);
//     setAutoPlay(false);
//   };

//   const prevSlide = () => {
//     setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
//     setAutoPlay(false);
//   };

//   const goToSlide = (index) => {
//     setCurrentSlide(index);
//     setAutoPlay(false);
//   };

//   const slide = slides[currentSlide];

//   return (
//     <div className="bg-red-600 border-b-4 border-red-700">
//       {/* Carousel Container */}
//       <div className="max-w-full mx-auto px-0">
//         {/* Main Carousel */}
//         <div className="relative overflow-hidden">
//           {/* Slides */}
//           {slides.map((s, index) => (
//             <div
//               key={s.id}
//               className={`transition-opacity duration-1000 ${
//                 index === currentSlide ? "opacity-100" : "opacity-0 absolute"
//               }`}
//             >
//               {/* Slide Background */}
//               <div className={`bg-gradient-to-r ${s.colors} min-h-screen md:min-h-[600px] flex items-center`}>
//                 <div className="w-full max-w-full mx-auto px-9 py-20 flex items-center justify-between gap-12">
//                   {/* Left Content */}
//                   <div className="flex-1 z-10">
//                     {/* Main Title */}
//                     <h1 className="text-6xl md:text-8xl font-black text-red-600 mb-6 leading-tight">
//                       {s.title}
//                     </h1>

//                     {/* Subtitle & Discount */}
//                     <div className="mb-8">
//                       <p className="text-3xl font-bold text-gray-800 mb-2">
//                         {s.subtitle}
//                       </p>
//                       <p className="text-8xl md:text-9xl font-black text-red-600 leading-none">
//                         {s.discount}
//                       </p>
//                     </div>

//                     {/* Tagline */}
//                     <p className="text-xl text-gray-700 mb-8 font-medium">
//                       {s.tagline}
//                     </p>

//                     {/* Shop Now Button */}
//                     <Link
//                       href="/shop"
//                       className="inline-block bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-16 rounded-full transition transform hover:scale-105 shadow-lg text-xl"
//                     >
//                       SHOP NOW
//                     </Link>
//                   </div>

//                   {/* Right Image/Emoji */}
//                   <div className="flex-1 text-center">
//                     <div className="text-10xl md:text-12xl lg:text-16xl animate-bounce">
//                       {s.image}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}

//           {/* Previous Button */}
//           <button
//             onClick={prevSlide}
//             onMouseEnter={() => setAutoPlay(false)}
//             onMouseLeave={() => setAutoPlay(true)}
//             className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white hover:bg-gray-200 rounded-full w-12 h-12 flex items-center justify-center transition shadow-lg"
//           >
//             <span className="text-2xl text-gray-800">‹</span>
//           </button>

//           {/* Next Button */}
//           <button
//             onClick={nextSlide}
//             onMouseEnter={() => setAutoPlay(false)}
//             onMouseLeave={() => setAutoPlay(true)}
//             className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white hover:bg-gray-200 rounded-full w-12 h-12 flex items-center justify-center transition shadow-lg"
//           >
//             <span className="text-2xl text-gray-800">›</span>
//           </button>
//         </div>

//         {/* Dot Indicators */}
//         <div className="bg-red-600 py-6 flex items-center justify-center gap-3">
//           {slides.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => goToSlide(index)}
//               className={`rounded-full transition ${
//                 index === currentSlide
//                   ? "bg-yellow-300 w-3 h-3"
//                   : "bg-gray-300 hover:bg-gray-400 w-2 h-2"
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
import React from 'react'

const HeaderCarousel = () => {
  return (
    <div>
      hi
      
    </div>
  )
}

export default HeaderCarousel
