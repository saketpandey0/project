"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer"


export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) throw new Error("Failed to send message");

      setStatus("success");
      setFormData({ name: "",  email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      setStatus("error");
      setErrorMessage("Failed to send message. Please try again.");
    }
  };

  return (
    <div className="bg-white">
        <Navbar theme="dark" />
        <section className="w-full text-black py-20 md:py-28 px-6 sm:px-10 md:px-20 lg:px-32">
        <div className="flex flex-col md:flex-row items-start justify-between gap-16 md:gap-24">
            <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1"
            >
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-semibold mb-8 leading-tight">
                Create the <br /> future. <br /> Contact us.
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
                Get in touch to share your product challenge and we’ll reach out to
                schedule an intro call.
            </p>
            </motion.div>

            <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex-1 w-full max-w-xl space-y-8"
            >
            <div>
                <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                }
                className="w-full border-b border-black focus:border-gray-600 focus:outline-none py-2 text-lg"
                placeholder="Name*"
                />
            </div>

            <div>
                <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                }
                className="w-full border-b border-black focus:border-gray-600 focus:outline-none py-2 text-lg"
                placeholder="Email Address*"
                />
            </div>

            <div>
                <textarea
                id="message"
                name="message"
                required
                rows={3}
                value={formData.message}
                onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                }
                className="w-full border-b border-black focus:border-gray-600 focus:outline-none py-2 text-lg resize-none"
                placeholder="Message*"
                />
            </div>

            {status === "error" && (
                <div className="p-3 border border-red-400 rounded-lg text-red-500 bg-red-50 text-sm">
                {errorMessage}
                </div>
            )}

            {status === "success" && (
                <div className="p-3 border border-green-400 rounded-lg text-green-600 bg-green-50 text-sm">
                Message sent successfully! We’ll get back to you soon.
                </div>
            )}

            <p className="text-gray-500 text-sm">
                By submitting, you agree to Whipsaw’s{" "}
                <Link
                href="#"
                className="underline hover:text-black transition-colors"
                >
                Privacy Policy
                </Link>
                .
            </p>

            <button
                type="submit"
                disabled={status === "loading"}
                className="bg-black text-white rounded-full px-10 py-3 text-lg font-medium hover:bg-gray-900 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {status === "loading" ? "Sending..." : "Submit"}
            </button>
            </motion.form>
        </div>
        </section>
        <Footer></Footer>
    </div>
  );
}
