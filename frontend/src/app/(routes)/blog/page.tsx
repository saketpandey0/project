'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BlogCard from '@/components/blog/BlogCard';

interface Blog {
    _id: string;
    title: string;
    slug: string;
    excerpt: string;
    author: string;
    category: string;
    tags: string[];
    image?: string;
    createdAt: string;
}

export default function BlogPage() {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        const fetchBlogs = async () => {
            setLoading(true);
            setError(null);
            
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/blog?page=${page}&limit=9&published=true`
                );
                
                if (!response.ok) {
                    throw new Error('Failed to fetch blogs');
                }
                
                const data = await response.json();
    
                if (data.success) {
                    setBlogs(data.data);
                    setTotalPages(data.pagination?.pages || 1);
                } else {
                    throw new Error(data.message || 'Failed to load blogs');
                }
            } catch (error) {
                console.error('Error fetching blogs:', error);
                setError('Failed to load blogs. Please try again later.');
            } finally {
                setLoading(false);
            }
        };
        fetchBlogs();
    }, [page]); 

    const calculateReadTime = (content: string) => {
        if (!content) return 1;
        const wordsPerMinute = 200;
        const words = content.trim().split(/\s+/).length;
        return Math.max(1, Math.ceil(words / wordsPerMinute));
    };

    return (
        <div className="min-h-screen bg-black">
            <Navbar />

            <div className="container mx-auto px-6 sm:px-10 md:px-20 lg:px-36 py-20 md:py-32">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-6">
                        Ideas, News & Breakthroughs
                    </h1>
                </motion.div>

                {error && (
                    <div className="mb-8 p-4 bg-red-900/20 border border-red-500 rounded-lg text-red-400">
                        {error}
                    </div>
                )}

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="animate-pulse">
                                <div className="bg-zinc-900 h-64 rounded-lg mb-4" />
                                <div className="bg-zinc-900 h-4 w-3/4 rounded mb-2" />
                                <div className="bg-zinc-900 h-4 w-1/2 rounded" />
                            </div>
                        ))}
                    </div>
                ) : blogs.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-400 text-lg">No blog posts available yet.</p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {blogs.map((blog, index) => (
                                <motion.div
                                    key={blog._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                >
                                    <Link href={`/blog/${blog.slug}`}>
                                        <BlogCard
                                            image={blog.image || '/blog-placeholder.jpg'}
                                            category={blog.category}
                                            readTime={`${calculateReadTime(blog.excerpt || '')} min read`}
                                            title={blog.title}
                                            tags={blog.tags}
                                        />
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        {totalPages > 1 && (
                            <div className="flex justify-center gap-2 mt-12">
                                <button
                                    onClick={() => setPage(prev => Math.max(1, prev - 1))}
                                    disabled={page === 1}
                                    className="px-4 py-2 rounded-full bg-zinc-100 text-white hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
                                >
                                    Previous
                                </button>
                                
                                {[...Array(totalPages)].map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setPage(i + 1)}
                                        className={`px-4 py-2 rounded-full transition ${
                                            page === i + 1
                                                ? 'bg-white text-black'
                                                : 'bg-zinc-900 text-white hover:bg-zinc-800'
                                        }`}
                                    >
                                        {i + 1}
                                    </button>
                                ))}
                                
                                <button
                                    onClick={() => setPage(prev => Math.min(totalPages, prev + 1))}
                                    disabled={page === totalPages}
                                    className="px-4 py-2 rounded-full bg-zinc-900 text-white hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
            <Footer />
        </div>
    );
}