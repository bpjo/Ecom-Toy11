
// import { useState } from "react";
// import Link from "next/link";

// export default function Footer() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);
//   const [error, setError] = useState("");

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setSuccess(false);

//     if (!formData.name || !formData.email || !formData.message) {
//       setError("Please fill in all fields");
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await fetch("http://localhost:4000/api/outreach", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       });

//       const data = await response.json();

//       if (data.success) {
//         setSuccess(true);
//         setFormData({ name: "", email: "", message: "" });
//         setTimeout(() => setSuccess(false), 5000);
//       } else {
//         setError(data.message || "Failed to send message");
//       }
//     } catch (err) {
//       setError("Error sending message");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <footer 
//       className="text-white mt-10 bg-cover bg-center bg-fixed relative overflow-hidden"
//       style={{
//         // backgroundImage: "redfooter.jpeg",
//         backgroundImage: "url('redfooter.jpeg')",
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//       }}
//     >
//       {/* Premium gradient overlay for better text readability */}
//       <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>

//       {/* Decorative toys pattern overlay */}
//       <div className="absolute inset-0 opacity-10" style={{
//         backgroundImage: "radial-gradient(circle, rgba(255,215,0,0.1) 1px, transparent 1px)",
//         backgroundSize: "50px 50px",
//       }}></div>

//       {/* Main Content */}
//       <div className="relative z-10">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          
//           {/* Divider */}
//           <div className="h-1 bg-gradient-to-r from-yellow-300 via-red-400 to-yellow-300 rounded-full mb-16 lg:mb-20 opacity-50"></div>

//           {/* Get in Touch Section - Desktop Layout with Left/Right Split */}
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-16 lg:mb-20">
//             {/* Left Side Content - Hidden on Mobile, Visible on Desktop */}
//             <div className="hidden lg:block lg:col-span-2">
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
//                 {/* Brand Section */}
//                 <div>
//                   <div className="flex items-center gap-3 mb-4">
//                     <span className="text-4xl">🎮</span>
//                     <h3 className="text-2xl font-extrabold text-yellow-300 drop-shadow-lg">
//                       World Toy Center
//                     </h3>
//                   </div>
//                   <p className="text-gray-100 leading-relaxed mb-4 text-sm">
//                     Your ultimate destination for toys, games, and fun activities for children of all ages.
//                   </p>
//                   <div className="flex gap-4">
//                     <a href="#" className="text-2xl hover:scale-125 transition-transform duration-200">📱</a>
//                     <a href="#" className="text-2xl hover:scale-125 transition-transform duration-200">📘</a>
//                     <a href="#" className="text-2xl hover:scale-125 transition-transform duration-200">📷</a>
//                     <a href="#" className="text-2xl hover:scale-125 transition-transform duration-200">🎵</a>
//                   </div>
//                 </div>

//                 {/* Quick Links & Contact */}
//                 <div className="grid grid-cols-2 gap-6">
//                   {/* Quick Links */}
//                   <div>
//                     <h4 className="text-lg font-bold mb-4 text-yellow-300 flex items-center gap-2">
//                       <span>⚡</span> Quick Links
//                     </h4>
//                     <ul className="space-y-2">
//                       <li><Link href="/" className="text-gray-100 hover:text-yellow-300 transition-colors duration-200 font-medium text-sm">→ Home</Link></li>
//                       <li><Link href="/shop" className="text-gray-100 hover:text-yellow-300 transition-colors duration-200 font-medium text-sm">→ Shop</Link></li>
//                       <li><Link href="/sale" className="text-gray-100 hover:text-yellow-300 transition-colors duration-200 font-medium text-sm">→ Sale</Link></li>
//                       <li><Link href="/blog" className="text-gray-100 hover:text-yellow-300 transition-colors duration-200 font-medium text-sm">→ Blog</Link></li>
//                       <li><Link href="/profile" className="text-gray-100 hover:text-yellow-300 transition-colors duration-200 font-medium text-sm">→ My Account</Link></li>
//                     </ul>
//                   </div>

//                   {/* Contact Info */}
//                   <div>
//                     <h4 className="text-lg font-bold mb-4 text-yellow-300 flex items-center gap-2">
//                       <span>📞</span> Contact Us
//                     </h4>
//                     <ul className="space-y-2 text-gray-100 text-sm">
//                       <li className="flex items-start gap-2 hover:text-yellow-300 transition-colors">
//                         <span>📧</span> support@worldtoycenter.com
//                       </li>
//                       <li className="flex items-start gap-2 hover:text-yellow-300 transition-colors">
//                         <span>📞</span> 1-800-TOY-WORLD
//                       </li>
//                       <li className="flex items-start gap-2 hover:text-yellow-300 transition-colors">
//                         <span>📍</span> India
//                       </li>
//                       <li className="flex items-start gap-2 hover:text-yellow-300 transition-colors">
//                         <span>⏰</span> 24/7 Customer Support
//                       </li>
//                     </ul>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Right Side - Smaller Get in Touch Form */}
//             <div className="lg:col-span-1 bg-gradient-to-br from-red-600/90 to-red-800/90 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-yellow-300/30 shadow-2xl">
//             <div className="flex items-center gap-2 mb-4">
//               <span className="text-3xl">✉️</span>
//               <h2 className="text-xl md:text-2xl lg:text-xl font-bold text-yellow-300">Get in Touch</h2>
//             </div>
            
//             <p className="text-gray-100 mb-5 text-xs md:text-sm lg:text-xs leading-relaxed">
//               Have feedback? We'd love to hear from you!
//             </p>

//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div className="grid grid-cols-1 gap-4">
//                 {/* Name */}
//                 <div>
//                   <label className="text-yellow-300 text-sm font-semibold mb-2 block">Your Name</label>
//                   <input
//                     type="text"
//                     name="name"
//                     value={formData.name}
//                     onChange={handleInputChange}
//                     placeholder="Enter your name"
//                     className="w-full px-4 py-3 rounded-lg bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:bg-white transition-all duration-200 font-medium"
//                   />
//                 </div>

//                 {/* Email */}
//                 <div>
//                   <label className="text-yellow-300 text-sm font-semibold mb-2 block">Your Email</label>
//                   <input
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleInputChange}
//                     placeholder="Enter your email"
//                     className="w-full px-4 py-3 rounded-lg bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:bg-white transition-all duration-200 font-medium"
//                   />
//                 </div>
//               </div>

//               {/* Message */}
//               <div>
//                 <label className="text-yellow-300 text-sm font-semibold mb-2 block">Your Message</label>
//                 <textarea
//                   name="message"
//                   value={formData.message}
//                   onChange={handleInputChange}
//                   placeholder="Share your feedback or review..."
//                   rows="4"
//                   className="w-full px-4 py-3 rounded-lg bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:bg-white transition-all duration-200 font-medium resize-none"
//                 />
//               </div>

//               {/* Error Message */}
//               {error && (
//                 <div className="p-4 bg-red-900/80 border-l-4 border-yellow-300 text-yellow-100 rounded-lg text-sm font-medium flex items-center gap-2">
//                   <span>⚠️</span> {error}
//                 </div>
//               )}

//               {/* Success Message */}
//               {success && (
//                 <div className="p-4 bg-green-500/80 border-l-4 border-green-300 text-white rounded-lg text-sm font-medium flex items-center gap-2 animate-pulse">
//                   <span>✓</span> Thank you! Your message has been received.
//                 </div>
//               )}

//               {/* Submit Button */}
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full bg-gradient-to-r from-yellow-300 to-yellow-400 hover:from-yellow-400 hover:to-yellow-500 text-red-700 font-bold py-3 md:py-4 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 shadow-lg text-base md:text-lg"
//               >
//                 {loading ? "🔄 Sending..." : "📤 Send Message"}
//               </button>
//             </form>
//             </div>
//           </div>

//           {/* Bottom Footer */}
//           <div className="border-t border-yellow-300/30 pt-8">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
//               <div className="text-center md:text-left">
//                 <p className="text-gray-100 font-medium">&copy; 2025 World Toy Center. All rights reserved.</p>
//               </div>
//               <div className="flex flex-wrap gap-4 md:gap-6 justify-center md:justify-end text-sm">
//                 <Link href="#" className="text-gray-100 hover:text-yellow-300 transition-colors duration-200 font-medium">Privacy Policy</Link>
//                 <span className="text-gray-400">|</span>
//                 <Link href="#" className="text-gray-100 hover:text-yellow-300 transition-colors duration-200 font-medium">Terms of Service</Link>
//                 <span className="text-gray-400">|</span>
//                 <Link href="#" className="text-gray-100 hover:text-yellow-300 transition-colors duration-200 font-medium">Cookie Policy</Link>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Floating toy decorations */}
//       <div className="absolute bottom-0 left-0 text-6xl opacity-10 animate-bounce" style={{animationDuration: '4s'}}>🎮</div>
//       <div className="absolute top-20 right-10 text-5xl opacity-10" style={{animation: 'float 6s ease-in-out infinite'}}>🧩</div>
      
//       <style>{`
//         @keyframes float {
//           0%, 100% { transform: translateY(0px); }
//           50% { transform: translateY(-20px); }
//         }
//       `}</style>
//     </footer>
//   );
// }


"use client";

import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!formData.name || !formData.email || !formData.message) {
      setError("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("http://localhost:4000/api/outreach", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSuccess(false), 5000);
      } else {
        setError(data.message || "Failed to send message");
      }
    } catch (err) {
      setError("Error sending message");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer 
      className="text-white mt-10 bg-cover bg-center bg-fixed relative overflow-hidden"
      style={{
        // backgroundImage: "redfooter.jpeg",
        backgroundImage: "url('/footerr.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Premium gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>

      {/* Decorative toys pattern overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: "radial-gradient(circle, rgba(255,215,0,0.1) 1px, transparent 1px)",
        backgroundSize: "50px 50px",
      }}></div>

      {/* Main Content */}
      <div className="relative z-10">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          
          {/* Divider */}
          <div className="h-1 bg-gradient-to-r from-yellow-300 via-red-400 to-yellow-300 rounded-full mb-16 lg:mb-20 opacity-50"></div>

          {/* Get in Touch Section - Desktop Layout with Left/Right Split */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-16 lg:mb-20">
            {/* Left Side Content - Hidden on Mobile, Visible on Desktop */}
            <div className="hidden lg:block lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                {/* Brand Section */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl">🎮</span>
                    <h3 className="text-2xl font-extrabold text-yellow-300 drop-shadow-lg">
                      World Toy Center
                    </h3>
                  </div>
                  <p className="text-gray-100 leading-relaxed mb-4 text-sm">
                    Your ultimate destination for toys, games, and fun activities for children of all ages.
                  </p>
                  <div className="flex gap-4">
                    <a href="#" className="text-2xl hover:scale-125 transition-transform duration-200">📱</a>
                    <a href="#" className="text-2xl hover:scale-125 transition-transform duration-200">📘</a>
                    <a href="#" className="text-2xl hover:scale-125 transition-transform duration-200">📷</a>
                    <a href="#" className="text-2xl hover:scale-125 transition-transform duration-200">🎵</a>
                  </div>
                </div>

                {/* Quick Links & Contact */}
                <div className="grid grid-cols-2 gap-6">
                  {/* Quick Links */}
                  <div>
                    <h4 className="text-lg font-bold mb-4 text-yellow-300 flex items-center gap-2">
                      <span>⚡</span> Quick Links
                    </h4>
                    <ul className="space-y-2">
                      <li><Link href="/" className="text-gray-100 hover:text-yellow-300 transition-colors duration-200 font-medium text-sm">→ Home</Link></li>
                      <li><Link href="/shop" className="text-gray-100 hover:text-yellow-300 transition-colors duration-200 font-medium text-sm">→ Shop</Link></li>
                      <li><Link href="/sale" className="text-gray-100 hover:text-yellow-300 transition-colors duration-200 font-medium text-sm">→ Sale</Link></li>
                      <li><Link href="/blog" className="text-gray-100 hover:text-yellow-300 transition-colors duration-200 font-medium text-sm">→ Blog</Link></li>
                      <li><Link href="/profile" className="text-gray-100 hover:text-yellow-300 transition-colors duration-200 font-medium text-sm">→ My Account</Link></li>
                    </ul>
                  </div>

                  {/* Contact Info */}
                  <div>
                    <h4 className="text-lg font-bold mb-4 text-yellow-300 flex items-center gap-2">
                      <span>📞</span> Contact Us
                    </h4>
                    <ul className="space-y-2 text-gray-100 text-sm">
                      <li className="flex items-start gap-2 hover:text-yellow-300 transition-colors">
                        <span>📧</span> support@worldtoycenter.com
                      </li>
                      <li className="flex items-start gap-2 hover:text-yellow-300 transition-colors">
                        <span>📞</span> 1-800-TOY-WORLD
                      </li>
                      <li className="flex items-start gap-2 hover:text-yellow-300 transition-colors">
                        <span>📍</span> India
                      </li>
                      <li className="flex items-start gap-2 hover:text-yellow-300 transition-colors">
                        <span>⏰</span> 24/7 Customer Support
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Smaller Get in Touch Form */}
            <div className="lg:col-span-1 bg-gradient-to-br from-red-600/90 to-red-800/90 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-yellow-300/30 shadow-2xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">✉️</span>
              <h2 className="text-xl md:text-2xl lg:text-xl font-bold text-yellow-300">Get in Touch</h2>
            </div>
            
            <p className="text-gray-100 mb-5 text-xs md:text-sm lg:text-xs leading-relaxed">
              Have feedback? We'd love to hear from you!
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                {/* Name */}
                <div>
                  <label className="text-yellow-300 text-sm font-semibold mb-2 block">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-lg bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:bg-white transition-all duration-200 font-medium"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="text-yellow-300 text-sm font-semibold mb-2 block">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-lg bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:bg-white transition-all duration-200 font-medium"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="text-yellow-300 text-sm font-semibold mb-2 block">Your Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Share your feedback or review..."
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:bg-white transition-all duration-200 font-medium resize-none"
                />
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-4 bg-red-900/80 border-l-4 border-yellow-300 text-yellow-100 rounded-lg text-sm font-medium flex items-center gap-2">
                  <span>⚠️</span> {error}
                </div>
              )}

              {/* Success Message */}
              {success && (
                <div className="p-4 bg-green-500/80 border-l-4 border-green-300 text-white rounded-lg text-sm font-medium flex items-center gap-2 animate-pulse">
                  <span>✓</span> Thank you! Your message has been received.
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-yellow-300 to-yellow-400 hover:from-yellow-400 hover:to-yellow-500 text-red-700 font-bold py-3 md:py-4 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 shadow-lg text-base md:text-lg"
              >
                {loading ? "🔄 Sending..." : "📤 Send Message"}
              </button>
            </form>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-yellow-300/30 pt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
              <div className="text-center md:text-left">
                <p className="text-gray-100 font-medium">&copy; 2025 World Toy Center. All rights reserved.</p>
              </div>
              <div className="flex flex-wrap gap-4 md:gap-6 justify-center md:justify-end text-sm">
                <Link href="#" className="text-gray-100 hover:text-yellow-300 transition-colors duration-200 font-medium">Privacy Policy</Link>
                <span className="text-gray-400">|</span>
                <Link href="#" className="text-gray-100 hover:text-yellow-300 transition-colors duration-200 font-medium">Terms of Service</Link>
                <span className="text-gray-400">|</span>
                <Link href="#" className="text-gray-100 hover:text-yellow-300 transition-colors duration-200 font-medium">Cookie Policy</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating toy decorations */}
      <div className="absolute bottom-0 left-0 text-6xl opacity-10 animate-bounce" style={{animationDuration: '4s'}}>🎮</div>
      <div className="absolute top-20 right-10 text-5xl opacity-10" style={{animation: 'float 6s ease-in-out infinite'}}>🧩</div>
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </footer>
  );
}
