'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Calendar, User, Clock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

interface BlogPost {
  title: string;
  content: string;
  author: string;
  category: string;
  tags: string[];
  image?: string;
  createdAt: string;
  slug: string;
}

export default function BlogDetailPage() {
  const params = useParams();
  const [blog, setBlog] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!params.slug) return;

    const fetchBlog = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/blog/${params.slug}`);
        if (!response.ok) {
          if (response.status === 404) setError('Blog post not found');
          else throw new Error('Failed to fetch blog');
          return;
        }
        const data = await response.json();
        if (data.success) setBlog(data.data);
        else setError(data.message || 'Failed to load blog post');
      } catch (error) {
        console.error('Error fetching blog:', error);
        setError('Failed to load blog post. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [params.slug]);


  const calculateReadTime = (content: string) => {
    if (!content) return 1;
    const wordsPerMinute = 200;
    const words = content.trim().split(/\s+/).length;
    return Math.max(1, Math.ceil(words / wordsPerMinute));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-lg">Loading...</div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-black">
        <Navbar />
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl text-white mb-4">
            {error || 'Post Not Found'}
          </h1>
          <p className="text-gray-400 mb-6">
            The blog post you&apos;re looking for doesn&apos;t exist or has been removed.
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-white bg-zinc-900 hover:bg-zinc-800 px-6 py-3 rounded-full transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <article className="container mx-auto px-6 sm:px-10 md:px-20 lg:px-36 py-20">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6">
            <Badge variant="subtle" className="mb-4">
              {blog.category}
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-6 leading-tight">
              {blog.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-gray-400 mb-12 pb-12 border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{blog.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{new Date(blog.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{calculateReadTime(blog.content)} min read</span>
            </div>
          </div>

          {blog.image && (
            <div className="mb-12 rounded-lg overflow-hidden">
              <Image
                src={blog.image}
                alt={blog.title}
                width={1200}   // or desired width
                height={600}   // or desired height
                className="w-full h-[400px] md:h-[600px] object-cover"
              />
            </div>
          )}

          <div className="prose prose-invert prose-lg max-w-none">
            {blog.content.split('\n\n').map((paragraph, index) => {
              if (!paragraph.trim()) return null;
              return (
                <p key={index} className="text-gray-300 text-lg leading-relaxed mb-6">
                  {paragraph}
                </p>
              );
            })}
          </div>

          {blog.tags && blog.tags.length > 0 && (
            <div className="mt-12 pt-12 border-t border-zinc-800">
              <h3 className="text-white font-medium mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {blog.tags.map((tag, index) => (
                  <Badge key={index} variant="subtle" className=" bg-white">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </article>

      <Footer />
    </div>
  );
}