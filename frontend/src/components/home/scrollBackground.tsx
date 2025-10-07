'use client'
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface ScrollBackgroundProps {
  children: React.ReactNode;
}

export const ScrollBackground = ({ children }: ScrollBackgroundProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [
      "hsl(0, 0%, 5%)",      
      "hsl(0, 85%, 45%)",      
      "hsl(220, 90%, 55%)",  
      "hsl(270, 75%, 60%)",    
      "hsl(160, 70%, 50%)",    
    ]
  );

  return (
    <div ref={containerRef} className="relative">
      <motion.div
        className="fixed inset-0 -z-10"
        style={{ backgroundColor }}
      />
      {children}
    </div>
  );
};
