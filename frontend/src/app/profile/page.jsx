// "use client";

// import Link from "next/link";
// import { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { login, signup, logout } from "@/redux/slices/authSlice";

// export default function ProfilePage() {
//   const dispatch = useDispatch();
//   const { user, loading, error, successMessage } = useSelector((state) => state.auth);
//   const [isLoginMode, setIsLoginMode] = useState(true);
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     passwordConfirm: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (isLoginMode) {
//       dispatch(login({ email: formData.email, password: formData.password }));
//     } else {
//       if (formData.password !== formData.passwordConfirm) {
//         return;
//       }
//       dispatch(
//         signup({
//           name: formData.name,
//           email: formData.email,
//           password: formData.password,
//           passwordConfirm: formData.passwordConfirm,
//         })
//       );
//     }
//     setFormData({ name: "", email: "", password: "", passwordConfirm: "" });
//   };

//   const handleLogout = () => {
//     dispatch(logout());
//     setFormData({ name: "", email: "", password: "", passwordConfirm: "" });
//   };

//   if (user) {
//     return (
//       <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
//         <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">
//           <h1 className="text-2xl font-semibold text-center text-gray-800">
//             Profile
//           </h1>

//           <div className="mt-6 space-y-4 bg-blue-50 p-4 rounded-lg">
//             <div>
//               <p className="text-sm text-gray-600">Name</p>
//               <p className="text-lg font-medium text-gray-900">{user.name}</p>
//             </div>
//             <div>
//               <p className="text-sm text-gray-600">Email</p>
//               <p className="text-lg font-medium text-gray-900">{user.email}</p>
//             </div>
//           </div>

//           <Link href="/orders" className="w-full block">
//             <button className="w-full mt-6 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition">
//               Your Orders
//             </button>
//           </Link>

//           <button
//             onClick={handleLogout}
//             className="w-full mt-4 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition"
//           >
//             Logout
//           </button>

//           <p className="mt-6 text-center">
//             <Link href="/" className="text-sm text-blue-600 hover:underline">
//               ← Back to Home
//             </Link>
//           </p>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
//       <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">
//         <h1 className="text-2xl font-semibold text-center text-gray-800 mb-2">
//           {isLoginMode ? "Login" : "Sign Up"}
//         </h1>
//         <p className="text-center text-gray-600 text-sm mb-6">
//           {isLoginMode
//             ? "Welcome back to worldToyCenter"
//             : "Create your worldToyCenter account"}
//         </p>

//         {error && (
//           <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
//             {error}
//           </div>
//         )}

//         {successMessage && (
//           <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
//             {successMessage}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {!isLoginMode && (
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Name
//               </label>
//               <input
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 required={!isLoginMode}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//                 placeholder="John Doe"
//               />
//             </div>
//           )}

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Email
//             </label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//               placeholder="your@email.com"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Password
//             </label>
//             <input
//               type="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               required
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//               placeholder="••••••••"
//             />
//           </div>

//           {!isLoginMode && (
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Confirm Password
//               </label>
//               <input
//                 type="password"
//                 name="passwordConfirm"
//                 value={formData.passwordConfirm}
//                 onChange={handleChange}
//                 required={!isLoginMode}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//                 placeholder="••••••••"
//               />
//               {!isLoginMode &&
//                 formData.password &&
//                 formData.passwordConfirm &&
//                 formData.password !== formData.passwordConfirm && (
//                   <p className="text-red-500 text-sm mt-1">
//                     Passwords do not match
//                   </p>
//                 )}
//             </div>
//           )}

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50"
//           >
//             {loading ? "Processing..." : isLoginMode ? "Login" : "Sign Up"}
//           </button>
//         </form>

//         <div className="mt-6 text-center">
//           <p className="text-sm text-gray-600">
//             {isLoginMode ? "Don't have an account?" : "Already have an account?"}{" "}
//             <button
//               type="button"
//               onClick={() => {
//                 setIsLoginMode(!isLoginMode);
//                 setFormData({ name: "", email: "", password: "", passwordConfirm: "" });
//               }}
//               className="text-blue-600 hover:underline font-medium"
//             >
//               {isLoginMode ? "Sign Up" : "Login"}
//             </button>
//           </p>
//         </div>

//         <p className="mt-6 text-center">
//           <Link href="/" className="text-sm text-blue-600 hover:underline">
//             ← Back to Home
//           </Link>
//         </p>
//       </div>
//     </main>
//   );
// }

"use client";

import Link from "next/link";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, signup, logout } from "@/redux/slices/authSlice";

export default function ProfilePage() {
  const dispatch = useDispatch();
  const { user, loading, error, successMessage } = useSelector((state) => state.auth);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    passwordConfirm: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoginMode) {
      dispatch(login({ email: formData.email, password: formData.password }));
    } else {
      if (formData.password !== formData.passwordConfirm) {
        return;
      }
      dispatch(
        signup({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          passwordConfirm: formData.passwordConfirm,
        })
      );
    }
    setFormData({ name: "", email: "", password: "", passwordConfirm: "" });
  };

  const handleLogout = () => {
    dispatch(logout());
    setFormData({ name: "", email: "", password: "", passwordConfirm: "" });
  };

  if (user) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-2xl font-semibold text-center text-gray-800">
            Profile
          </h1>

          <div className="mt-6 space-y-4 bg-blue-50 p-4 rounded-lg">
            <div>
              <p className="text-sm text-gray-600">Name</p>
              <p className="text-lg font-medium text-gray-900">{user.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="text-lg font-medium text-gray-900">{user.email}</p>
            </div>
          </div>

          <Link href="/orders" className="w-full block">
            <button className="w-full mt-6 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition">
              Your Orders
            </button>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full mt-4 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition"
          >
            Logout
          </button>

          <p className="mt-6 text-center">
            <Link href="/" className="text-sm text-blue-600 hover:underline">
              ← Back to Home
            </Link>
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-2xl font-semibold text-center text-gray-800 mb-2">
          {isLoginMode ? "Login" : "Sign Up"}
        </h1>
        <p className="text-center text-gray-600 text-sm mb-6">
          {isLoginMode
            ? "Welcome back to worldToyCenter"
            : "Create your worldToyCenter account"}
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {successMessage && (
          <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLoginMode && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required={!isLoginMode}
                // ADDED text-gray-900 HERE
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900"
                placeholder="John Doe"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              // ADDED text-gray-900 HERE
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              // ADDED text-gray-900 HERE
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900"
              placeholder="••••••••"
            />
          </div>

          {!isLoginMode && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                name="passwordConfirm"
                value={formData.passwordConfirm}
                onChange={handleChange}
                required={!isLoginMode}
                // ADDED text-gray-900 HERE
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900"
                placeholder="••••••••"
              />
              {!isLoginMode &&
                formData.password &&
                formData.passwordConfirm &&
                formData.password !== formData.passwordConfirm && (
                  <p className="text-red-500 text-sm mt-1">
                    Passwords do not match
                  </p>
                )}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50"
          >
            {loading ? "Processing..." : isLoginMode ? "Login" : "Sign Up"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            {isLoginMode ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsLoginMode(!isLoginMode);
                setFormData({ name: "", email: "", password: "", passwordConfirm: "" });
              }}
              className="text-blue-600 hover:underline font-medium"
            >
              {isLoginMode ? "Sign Up" : "Login"}
            </button>
          </p>
        </div>

        <p className="mt-6 text-center">
          <Link href="/" className="text-sm text-blue-600 hover:underline">
            ← Back to Home
          </Link>
        </p>
      </div>
    </main>
  );
}