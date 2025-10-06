"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Plus, Edit, Trash2, LogOut } from "lucide-react";

interface Blog {
  _id: string;
  title: string;
  slug: string;
  tags: string[];
  excerpt: string;
  category: string;
  published: boolean;
  createdAt: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [showEditor, setShowEditor] = useState(false);
  const [currentBlog, setCurrentBlog] = useState<Blog | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/admin/login");
      return;
    }
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/blog?published=false`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await response.json();
      if (data.success) {
        setBlogs(data.data);
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post?")) return;

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/blog/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        setBlogs(blogs.filter((blog) => blog._id !== id));
      }
    } catch (error) {
      console.error("Error deleting blog:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/admin/login");
  };

  return (
    <div className="min-h-screen bg-black">
      <div className="border-b border-zinc-800">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-medium text-white">Admin Dashboard</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-medium text-white">Blog Posts</h2>
          <button
            onClick={() => setShowEditor(true)}
            className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full hover:bg-gray-100 transition"
          >
            <Plus className="w-4 h-4" />
            New Post
          </button>
        </div>

        {loading ? (
          <div className="text-center text-gray-400 py-12">Loading...</div>
        ) : (
          <div className="grid gap-4">
            {blogs.map((blog) => (
              <motion.div
                key={blog._id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-zinc-900 rounded-lg p-6 flex justify-between items-start"
              >
                <div className="flex-1">
                  <h3 className="text-white font-medium mb-2">{blog.title}</h3>
                  <p className="text-gray-400 text-sm mb-2">{blog.excerpt}</p>
                  <div className="flex gap-4 text-xs text-gray-500">
                    <span>{blog.category}</span>
                    <span>·</span>
                    <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                    <span>·</span>
                    <span
                      className={
                        blog.published ? "text-emerald-500" : "text-amber-500"
                      }
                    >
                      {blog.published ? "Published" : "Draft"}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setCurrentBlog(blog);
                      setShowEditor(true);
                    }}
                    className="p-2 text-gray-400 hover:text-white transition"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(blog._id)}
                    className="p-2 text-gray-400 hover:text-red-500 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {showEditor && (
        <BlogEditor
          blog={currentBlog}
          onClose={() => {
            setShowEditor(false);
            setCurrentBlog(null);
            fetchBlogs();
          }}
        />
      )}
    </div>
  );
}

interface BlogEditorProps {
  blog: Blog | null;
  onClose: () => void;
}

function BlogEditor({ blog, onClose }: BlogEditorProps) {
  const [formData, setFormData] = useState({
    title: blog?.title || "",
    content: blog?.excerpt || "",
    excerpt: blog?.excerpt || "",
    category: blog?.category || "Thinking",
    tags: blog?.tags?.join(", ") || "",
    image: "",
    published: blog?.published || false,
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const url = blog
        ? `${process.env.NEXT_PUBLIC_API_URL}/blog/${blog._id}`
        : `${process.env.NEXT_PUBLIC_API_URL}/blog`;

      const response = await fetch(url, {
        method: blog ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          tags: formData.tags.split(",").map((tag: any) => tag.trim()),
        }),
      });

      if (response.ok) {
        onClose();
      }
    } catch (error) {
      console.error("Error saving blog:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-zinc-900 rounded-lg p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        >
        <h2 className="text-2xl font-medium text-white mb-6">
          {blog ? "Edit Post" : "New Post"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label className="block text-white font-medium mb-2">Title *</label>
                <input
                    type="text"
                    value={formData.title}
                    onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                    required
                />
            </div>

            <div>
                <label className="block text-white font-medium mb-2">Excerpt</label>
                <textarea
                value={formData.excerpt}
                onChange={(e) =>
                    setFormData({ ...formData, excerpt: e.target.value })
                }
                rows={3}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 resize-none"
                />
            </div>

            <div>
                <label className="block text-white font-medium mb-2">
                Content *
                </label>
                <textarea
                value={formData.content}
                onChange={(e) =>
                    setFormData({ ...formData, content: e.target.value })
                }
                rows={10}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 resize-none"
                required
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                <label className="block text-white font-medium mb-2">
                    Category
                </label>
                <select
                    value={formData.category}
                    onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                >
                    <option value="Spotlight">Spotlight</option>
                    <option value="Thinking">Thinking</option>
                    <option value="News">News</option>
                    <option value="Insights">Insights</option>
                </select>
                </div>

                <div>
                    <label className="block text-white font-medium mb-2">
                        Tags (comma separated)
                    </label>
                    <input
                        type="text"
                        value={formData.tags}
                        onChange={(e) =>
                        setFormData({ ...formData, tags: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                        placeholder="Design, Innovation, Technology"
                    />
                </div>
            </div>

            <div>
                <label className="block text-white font-medium mb-2">
                    Image URL
                </label>
                <input
                    type="url"
                    value={formData.image}
                    onChange={(e) =>
                        setFormData({ ...formData, image: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                    placeholder="https://example.com/image.jpg"
                />
            </div>

            <div className="flex items-center gap-2">
                <input
                    type="checkbox"
                    id="published"
                    checked={formData.published}
                    onChange={(e) =>
                        setFormData({ ...formData, published: e.target.checked })
                    }
                    className="w-4 h-4"
                />
                <label htmlFor="published" className="text-white">
                    Publish immediately
                </label>
            </div>  

            <div className="flex gap-4">
                <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-white text-black py-3 px-6 rounded-full font-medium hover:bg-gray-100 transition disabled:opacity-50"
                >
                    {loading ? "Saving..." : blog ? "Update Post" : "Create Post"}
                </button>
                <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-3 text-gray-400 hover:text-white transition"
                >
                    Cancel
                </button>
            </div>
        </form>
      </motion.div>
    </div>
  );
}
