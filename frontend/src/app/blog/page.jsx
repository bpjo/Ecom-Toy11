"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch("http://localhost:4000/api/blogs");
      const data = await response.json();

      if (data.success) {
        setBlogs(data.data.blogs);
      } else {
        setError("Failed to fetch blogs");
      }
    } catch (err) {
      setError("Error connecting to server");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-yellow-100 md:pt-24">
      {/* Header */}
      <div className="bg-red-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Toy World Blog</h1>
          <p className="text-xl text-yellow-200">Tips, guides, and stories about toys and child development</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-600 text-lg">Loading blog posts...</p>
            </div>
          ) : error ? (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-600 text-lg">{error}</p>
            </div>
          ) : blogs.length > 0 ? (
            blogs.map((blog) => (
              <Link key={blog._id} href={`/blog/${blog._id}`}>
                <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition transform hover:scale-105 cursor-pointer h-full">
                  {/* Image */}
                  <div className="h-48 bg-gray-200 overflow-hidden">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">
                      {blog.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {blog.description}
                    </p>

                    {/* Date */}
                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                    </div>

                    {/* Read More Link */}
                    <button className="mt-4 inline-block bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded transition">
                      Read More →
                    </button>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-600 text-lg">No blog posts available yet. Check back soon!</p>
            </div>
          )}
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-red-600 text-white py-12 mt-12">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Subscribe to Our Blog</h2>
          <p className="mb-6 text-yellow-200">Get the latest tips and updates about toys and child development delivered to your inbox.</p>
          <form className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg focus:outline-none text-gray-800"
            />
            <button
              type="submit"
              className="bg-yellow-400 hover:bg-yellow-300 text-red-600 font-bold px-6 py-3 rounded-lg transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Back to Home */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Link href="/" className="text-red-600 hover:text-red-700 font-semibold flex items-center gap-2">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
