'use client';
import { useState } from "react";
import { Blog } from "@/types/blog"
import { motion } from "framer-motion";

interface BlogEditorProps {
  blog: Blog | null;
  onClose: () => void;
}

export default function BlogEditor({ blog, onClose }: BlogEditorProps) {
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
      console.log(token);
      const url = blog
        ? `${process.env.NEXT_PUBLIC_API_URL}/api/blog/${blog._id}`
        : `${process.env.NEXT_PUBLIC_API_URL}/api/blog`;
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

      const data = await response.json();
      console.log("Backend response:", data);

      if (!response.ok) {
        throw new Error(data.message || "Failed to save blog");
      }
      onClose();
    } catch (error) {
      console.error("Error saving blog:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-zinc-800/10 flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-lg p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <h2 className="text-2xl font-medium text-black mb-6">
          {blog ? "Edit Post" : "New Post"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-black font-medium mb-2">Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="w-full px-4 py-3 bg-neutral-100 border border-zinc-700 rounded-lg text-black focus:outline-none focus:border-sky-500"
              required
            />
          </div>

          <div>
            <label className="block text-black font-medium mb-2">Excerpt</label>
            <textarea
              value={formData.excerpt}
              onChange={(e) =>
                setFormData({ ...formData, excerpt: e.target.value })
              }
              rows={3}
              className="w-full px-4 py-3 bg-neutral-100 border border-zinc-700 rounded-lg text-black focus:outline-none focus:border-sky-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-black font-medium mb-2">
              Content *
            </label>
            <textarea
              value={formData.content}
              onChange={(e) =>
                setFormData({ ...formData, content: e.target.value })
              }
              rows={10}
              className="w-full px-4 py-3 bg-neutral-100 border border-zinc-700 rounded-lg text-black focus:outline-none focus:border-sky-500 resize-none"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-black font-medium mb-2">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full px-4 py-3 bg-neutral-100 border border-zinc-700 rounded-lg text-black focus:outline-none focus:border-sky-500"
              >
                <option value="Spotlight">Spotlight</option>
                <option value="Thinking">Thinking</option>
                <option value="News">News</option>
                <option value="Insights">Insights</option>
              </select>
            </div>

            <div>
              <label className="block text-black font-medium mb-2">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) =>
                  setFormData({ ...formData, tags: e.target.value })
                }
                className="w-full px-4 py-3 bg-neutral-100 border border-zinc-700 rounded-lg text-black focus:outline-none focus:border-sky-500"
                placeholder="Design, Innovation, Technology"
              />
            </div>
          </div>

          <div>
            <label className="block text-black font-medium mb-2">
              Image URL
            </label>
            <input
              type="url"
              value={formData.image}
              onChange={(e) =>
                setFormData({ ...formData, image: e.target.value })
              }
              className="w-full px-4 py-3 bg-neutral-100 border border-zinc-700 rounded-lg text-black focus:outline-none focus:border-sky-500"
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
            <label htmlFor="published" className="text-black">
              Publish immediately
            </label>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-black text-white py-3 px-6 rounded-full font-medium cursor-pointer hover:text-gray-400 transition disabled:opacity-50"
            >
              {loading ? "Saving..." : blog ? "Update Post" : "Create Post"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 hover:text-gray-800 text-black bg-neutral-400 rounded-3xl transition cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

