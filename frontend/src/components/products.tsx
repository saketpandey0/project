'use client';
import React from "react";
import { motion } from "framer-motion";

interface Product {
    name: string;
    title: string;
    image: string;
    description: string;
    link: string;
}

export default function Products() {
  const products: Product[] = [
    { 
        name: "Owala",
        title: "Owala FreeSip Water Bottle", 
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=2787&auto=format&fit=crop",
        description: "Uniquely Functional and Artistically Styled", 
        link: "/owala" 
    },
    { 
        name: "IonQ",
        title: "IonQ Forte Enterprise", 
        image: "https://cdn.prod.website-files.com/6408a1a780c7da2f8396b3e8/67f7366d0f1ae7e9d62e96bd_IonQ_Home_Feature_3.jpg",
        description: "Redefining Quantum Computing Through Design Innovation", 
        link: "/ionq" 
    },
    { 
        name: "Aescape",
        title: "Aescape Massage Experience", 
        image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2940&auto=format&fit=crop",
        description: "Designing the Future of Automated Wellness", 
        link: "/aescape" 
    },
    { 
        name: "Life360",
        title: "Life360 Tile Bluetooth Tracker", 
        image: "https://cdn.prod.website-files.com/6408a1a780c7da2f8396b3e8/67f05f9ea415982fe2056037_Tile_Home_Feature.jpg",
        description: "A New Generation of Life360", 
        link: "/life360" 
    },
    {
        name: "nVent",
        title: "nVent HOFFMAN", 
        image: "https://cdn.prod.website-files.com/6408a1a780c7da2f8396b3e8/6823d44cb96893003fe4e59d_nvent%2Bhero-p-2000.jpg",
        description: "Innovative Solutions for a Sustainable Future", 
        link: "/nvent" 
    },
    {
        name: "Gridstack",
        title: "A NAS Built for creatives",
        image: "https://cdn.prod.website-files.com/6408a1a780c7da2f8396b3e8/67f05f59c4eac1e8edb6e16d_Gridstack_Home_Feature.jpg",
        description: "Gridstack: A New Era of Energy Management",
        link: "/gridstack"
    }
  ];

  const carouselRef = React.useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(true);

  const checkScrollability = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth);
    }
  };

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -200, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 200, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full min-h-screen py-20 bg-background">
      <div className="mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-12">
          Featured Projects
        </h2>
        
        <div className="relative">
          <div
            ref={carouselRef}
            onScroll={checkScrollability}
            className="flex gap-6 overflow-x-auto scroll-smooth pb-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {products.map((product, index) => (
              <motion.a
                key={index}
                href={product.link}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex-shrink-0 w-[420px] md:w-[400px] group cursor-pointer"
              >
                <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-muted mb-4">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      {product.name}
                    </p>
                    <h3 className="text-lg font-semibold text-foreground">
                      {product.title.split(' ').slice(1).join(' ')}
                    </h3>
                  </div>
                </div>
                <p className="text-xl md:text-2xl font-medium text-foreground leading-tight">
                  {product.description}
                </p>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
