"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Plus, Edit, Trash2, LogOut } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import BlogCard from "@/components/blog/BlogCard";
import BlogEditor from "@/components/blog/BlogEditor";
import { Blog } from "@/types/blog";

export default function AdminDashboard() {
  const router = useRouter()
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)
  const [showEditor, setShowEditor] = useState(false)
  const [currentBlog, setCurrentBlog] = useState<Blog | null>(null)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/admin/login")
      return
    }
    fetchBlogs()
  }, [])

  const fetchBlogs = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/blog?published=false`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      const data = await response.json()
      if (data.success) {
        setBlogs(data.data)
      }
    } catch (error) {
      console.error("Error fetching blogs:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post?")) return
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/blog/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (response.ok) {
        setBlogs((prev) => prev.filter((blog) => blog._id !== id))
      }
    } catch (error) {
      console.error("Error deleting blog:", error)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar theme="dark" onLogout={handleLogout} />

      <div className="container max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-medium text-black">Blog Posts</h2>
          <button
            onClick={() => setShowEditor(true)}
            className="flex items-center gap-2 bg-gray-100 text-black px-4 py-2 rounded-full hover:text-neutral-500 transition"
          >
            <Plus className="w-4 h-4" />
            New Post
          </button>
        </div>

        {loading ? (
          <div className="text-center text-gray-400 py-12">Loading...</div>
        ) : blogs.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            No unpublished blogs found.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog, idx) => {
              const mappedBlog = {
                id: idx,
                title: blog.title,
                category: blog.category || "Uncategorized",
                readTime: blog.readTime || "5 min read",
                tags: blog.tags || [],
                image:
                  blog.image ||
                  "https://via.placeholder.com/600x400?text=No+Image",
              }

              return (
                <div key={blog._id} className="relative group">
                  <BlogCard blog={mappedBlog} />
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition">
                    <button
                      onClick={() => setCurrentBlog(blog)}
                      className="bg-white/90 text-black px-3 py-1 rounded-full text-sm hover:bg-gray-100 mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(blog._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded-full text-sm hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {showEditor && (
        <BlogEditor
          blog={currentBlog}
          onClose={() => {
            setShowEditor(false)
            setCurrentBlog(null)
            fetchBlogs()
          }}
        />
      )}
    </div>
  )
}

