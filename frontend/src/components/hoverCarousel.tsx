"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";

export const HoverCarousel: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const [isHovering, setIsHovering] = useState<boolean>(false);
  const [scrollDirection, setScrollDirection] = useState<"left" | "right" | null>(null);

  const images: { src: string; alt: string }[] = [
    {
      src: "https://cdn.prod.website-files.com/64007488ac2f668174e03bc5/6635fd66cbc10a862437f781_Screenshot%202024-05-02%20at%209.20.51%E2%80%AFPM-p-2000.jpg",
      alt: "Random Nature Image",
    },
    {
      src: "https://cdn.prod.website-files.com/64007488ac2f668174e03bc5/6635fd660edfd934c9d79a6d_SarahLierzPhotography-8876.jpg",
      alt: "Random Technology Image",
    },
    {
      src: "https://cdn.prod.website-files.com/64007488ac2f668174e03bc5/6635fd4df5dd1257d8543cee__E7A2666-p-2000.jpg",
      alt: "Random City Image",
    },
    {
      src: "https://cdn.prod.website-files.com/64007488ac2f668174e03bc5/6635fd4e442db75534790cdc__E7A2581-1-2-p-2000.jpg",
      alt: "Random Art Image",
    },
    {
      src: "https://cdn.prod.website-files.com/64007488ac2f668174e03bc5/6635fd4dd8513e5d01bff6f7__E7A4168-Edit-Enhanced-SRv2-p-2000.jpg",
      alt: "Random Business Image",
    },
  ];

  // Smooth scrolling logic
  useEffect(() => {
    const container = scrollContainerRef.current;

    if (!container || !isHovering || !scrollDirection) {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      return;
    }

    const scroll = () => {
      if (container) {
        const scrollSpeed = 5;
        container.scrollLeft += scrollDirection === "right" ? scrollSpeed : -scrollSpeed;
      }
      animationFrameRef.current = requestAnimationFrame(scroll);
    };

    animationFrameRef.current = requestAnimationFrame(scroll);

    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isHovering, scrollDirection]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const containerWidth = rect.width;
    const threshold = containerWidth * 0.3;

    if (x < threshold) {
      setScrollDirection("left");
    } else if (x > containerWidth - threshold) {
      setScrollDirection("right");
    } else {
      setScrollDirection(null);
    }
  };

  return (
    <div className="relative w-full overflow-hidden">
      <div
        ref={scrollContainerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => {
          setIsHovering(false);
          setScrollDirection(null);
        }}
        className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth cursor-pointer"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {images.map((image, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[300px] sm:w-[400px] md:w-[500px] lg:w-[600px] h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px] relative"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 600px"
              className="object-cover rounded-lg"
              priority
            />
          </div>
        ))}
      </div>
    </div>
  );
};
