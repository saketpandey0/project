'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        setErrorMessage('');

        if (!formData.name || !formData.email || !formData.message) {
            setStatus('error');
            setErrorMessage('Please fill in all fields');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setStatus('error');
            setErrorMessage('Please enter a valid email address');
            return;
        }
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contact`, {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error('Failed to send message');
            }

            setStatus('success');
            setFormData({ name: '', email: '', message: '' });

            setTimeout(() => setStatus('idle'), 5000);
        } catch (error) {
            setStatus('error');
            setErrorMessage('Failed to send message. Please try again.');
        }
    };

  return (
    <div className="min-h-screen bg-black">
        <Navbar />

        <div className="container mx-auto px-6 sm:px-10 md:px-20 lg:px-36 py-20 md:py-32">
            <div className="grid md:grid-cols-2 gap-12 md:gap-16">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-6">
                        Let's start a conversation
                    </h1>
                    <p className="text-gray-400 text-lg mb-12">
                        Have a project in mind? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <Mail className="w-6 h-6 text-emerald-500 mt-1" />
                            <div>
                            <h3 className="text-white font-medium mb-1">Email</h3>
                            <a href="mailto:hello@whipsaw.com" className="text-gray-400 hover:text-white transition">
                                hello@whipsaw.com
                            </a>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <Phone className="w-6 h-6 text-emerald-500 mt-1" />
                        <div>
                            <h3 className="text-white font-medium mb-1">Phone</h3>
                            <a href="tel:+15551234567" className="text-gray-400 hover:text-white transition">
                                +1 (555) 123-4567
                            </a>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <MapPin className="w-6 h-6 text-emerald-500 mt-1" />
                        <div>
                            <h3 className="text-white font-medium mb-1">Office</h3>
                            <p className="text-gray-400">
                                123 Design Street<br />
                                San Francisco, CA 94102
                            </p>
                        </div>
                    </div>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-white font-medium mb-2">
                        Name *
                        </label>
                        <input
                            type="text"
                            id="name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition"
                            placeholder="Your name"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-white font-medium mb-2">
                        Email *
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition"
                            placeholder="your@email.com"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-white font-medium mb-2">
                        Message *
                        </label>
                        <textarea
                            id="message"
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            rows={6}
                            className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition resize-none"
                            placeholder="Tell us about your project..."
                            required
                        />
                    </div>

                    {status === 'error' && (
                        <div className="p-4 bg-red-900/20 border border-red-500 rounded-lg text-red-400">
                        {errorMessage}
                        </div>
                    )}

                    {status === 'success' && (
                        <div className="p-4 bg-emerald-900/20 border border-emerald-500 rounded-lg text-emerald-400">
                        Message sent successfully! We'll get back to you soon.
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="w-full bg-white text-black py-3 px-6 rounded-full font-medium hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {status === 'loading' ? (
                        'Sending...'
                        ) : (
                        <>
                            Send Message
                            <Send className="w-4 h-4" />
                        </>
                        )}
                    </button>
                    </form>
                </motion.div>
            </div>
        </div>
        <Footer />
    </div>
  );
}
