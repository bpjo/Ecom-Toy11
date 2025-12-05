"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";

export default function BlogPostPage() {
  const params = useParams();
  const blogId = params.id;
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [allBlogs, setAllBlogs] = useState([]);

  useEffect(() => {
    fetchBlog();
    fetchAllBlogs();
  }, [blogId]);

  const fetchBlog = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`http://localhost:4000/api/blogs/${blogId}`);
      const data = await response.json();

      if (data.success) {
        setBlog(data.data.blog);
      } else {
        setError("Blog post not found");
      }
    } catch (err) {
      setError("Error loading blog post");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllBlogs = async () => {
    try {
      const response = await fetch("http://localhost:4000/api/blogs");
      const data = await response.json();

      if (data.success) {
        setAllBlogs(data.data.blogs);
      }
    } catch (err) {
      console.error("Error fetching all blogs:", err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-yellow-100 flex items-center justify-center md:pt-24">
        <p className="text-gray-600 text-lg">Loading blog post...</p>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-yellow-100 flex items-center justify-center md:pt-24">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Blog Post Not Found</h1>
          <p className="text-gray-600 mb-6">{error || "The blog post you're looking for doesn't exist."}</p>
          <Link href="/blog" className="text-red-600 hover:text-red-700 font-semibold">
            ← Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const relatedBlogs = allBlogs
    .filter(b => b._id !== blogId)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-yellow-100 md:pt-24">
      {/* Header */}
      <div className="bg-red-600 text-white py-8">
        <div className="max-w-4xl mx-auto px-4">
          <Link href="/blog" className="text-yellow-300 hover:text-yellow-200 font-semibold mb-4 inline-block">
            ← Back to Blog
          </Link>
          <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>
          <div className="flex gap-6 text-yellow-200 text-sm">
            <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Featured Image */}
        <div className="mb-8 rounded-lg overflow-hidden">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-96 object-cover"
          />
        </div>

        {/* Article Content */}
        <article className="bg-white rounded-lg p-8 shadow-lg">
          <div className="prose prose-lg max-w-none text-gray-800 whitespace-pre-wrap">
            {blog.description}
          </div>
        </article>

        {/* Related Posts */}
        {relatedBlogs.length > 0 && (
          <div className="mt-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">More Blog Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedBlogs.map((relatedBlog) => (
                <Link key={relatedBlog._id} href={`/blog/${relatedBlog._id}`}>
                  <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition transform hover:scale-105 cursor-pointer h-full">
                    <div className="h-40 bg-gray-200">
                      <img
                        src={relatedBlog.image}
                        alt={relatedBlog.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-gray-800 mb-2 line-clamp-2">
                        {relatedBlog.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {new Date(relatedBlog.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
