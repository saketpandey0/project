'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BlogCard from '@/components/blogCard';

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
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        fetchBlogs();
    }, [page]);

    const fetchBlogs = async () => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blog?page=${page}&limit=9`);
            const data = await response.json();

            if (data.success) {
                setBlogs(data.data);
                setTotalPages(data.pagination.pages);
            }
        } catch (error) {
            console.error('Error fetching blogs:', error);
        } finally {
            setLoading(false);
        }
    };

    const calculateReadTime = (content: string) => {
        const wordsPerMinute = 200;
        const words = content.split(' ').length;
        return Math.ceil(words / wordsPerMinute);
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
                        Latest Insights
                    </h1>
                    <p className="text-gray-400 text-lg max-w-2xl">
                        Discover our latest ideas, breakthroughs, and perspectives on design, innovation, and the future.
                    </p>
                </motion.div>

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
                                {[...Array(totalPages)].map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setPage(i + 1)}
                                        className={`px-4 py-2 rounded-full transition ${page === i + 1
                                                ? 'bg-white text-black'
                                                : 'bg-zinc-900 text-white hover:bg-zinc-800'
                                            }`}
                                    >
                                        {i + 1}
                                    </button>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
            <Footer />
        </div>
    );
}
