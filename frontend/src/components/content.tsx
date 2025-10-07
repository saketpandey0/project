'use client';

import {Navbar} from "@/components/layout/Navbar";
import HeroVideo from "@/components/home/heroVideo";
import {useRef} from "react";
import { motion, useScroll, useTransform } from 'motion/react';


export default function Content() {
  const videoContainerRef = useRef(null);

  // 2. useScroll: Track the scroll progress of the video section
  // "start end": Starts tracking when the container's top hits the viewport's bottom (progress 0)
  // "center center": Ends tracking when the container's center hits the viewport's center (progress 1)
  const { scrollYProgress } = useScroll({
    target: videoContainerRef,
    offset: ["start end", "center center"],
  });

  // 3. useTransform: Map the scroll progress (0 to 1) to the desired scale value
  // The video starts smaller (0.8) and scales up to its full size (1.0)
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1.0]);

  // Optional: Add a slight fade-in effect for polish
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.6, 1]);

  // Placeholder video URL for a working demo. Replace with your local file.
  const videoSrc = "https://cdn.glitch.me/37f81881-2c1b-4f91-b3b0-6447e1329c42/skyline.mp4";

  return (
    // Increase min-h to ensure scrollability
    <div className="bg-gray-900 min-h-[300vh] text-white font-inter"> 
      <Navbar />

      {/* --- Hero Content: Placeholder to enable initial scrolling --- */}
      <section className="h-[100vh] flex flex-col items-center justify-center pt-24 text-center bg-gray-950">
        <div className="max-w-4xl px-4">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold leading-tight tracking-tighter">
            Scroll Down to See the Scaling Effect
          </h1>
          <p className="mt-6 text-xl text-gray-400">
            The video below will increase in size as it scrolls into the center of your screen.
          </p>
        </div>
      </section>

      {/* --- SCROLL TARGET SECTION (Video Container) --- */}
      <section 
        ref={videoContainerRef}
        className="h-[100vh] bg-black flex items-center justify-center p-4 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gray-800 flex items-center justify-center text-gray-500">
          <p className="text-2xl font-mono">Video Target Area</p>
        </div>
        
        {/* Motion element applying the scroll-based transformation */}
        <motion.div 
          className="relative w-full max-w-5xl h-3/4 rounded-3xl shadow-2xl overflow-hidden ring-4 ring-white/20"
          style={{ scale, opacity }} // Apply the animated scale and opacity values here
        >
          {/* Video Element (using object-cover to fit) */}
          <video
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            src={videoSrc} // Replace with "/video.mp4"
            
          />
        </motion.div>
      </section>

      {/* --- Post-Video Content: Placeholder to allow scrolling past --- */}
      <section className="h-[100vh] flex flex-col items-center justify-center text-center bg-gray-950">
        <div className="max-w-4xl px-4">
          <h2 className="text-5xl font-extrabold">
            Effect Complete
          </h2>
          <p className="mt-4 text-xl text-gray-400">
            The video has reached its full size and fit the container.
          </p>
        </div>
      </section>
    </div>
  );
}
