'use client';
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const PartnersSection = () => {
  const [visibleLogos, setVisibleLogos] = useState<number[]>([]);
  const [currentSet, setCurrentSet] = useState(0);

  const partnerSets = [
    ["Abbott", "Amazon", "Bobrick", "Boston Scientific", "Cisco", "Ford"],
    ["Logitech", "Meta", "Nike", "Samsung", "Tonal", "Sony"],
  ];

  useEffect(() => {
    const currentPartners = partnerSets[currentSet];
    let logoIndex = 0;

    const showNextLogo = () => {
      if (logoIndex < currentPartners.length) {
        setVisibleLogos((prev) => [...prev, logoIndex]);
        logoIndex++;
        setTimeout(showNextLogo, 250); 
      } else {
        setTimeout(() => {
          setVisibleLogos([]);
          setCurrentSet((prev) => (prev + 1) % partnerSets.length);
        }, 2500); 
      }
    };

    showNextLogo();
  }, [currentSet]);

  return (
    <section className="py-20 md:py-28 bg-black text-white overflow-hidden">
      <div className="pl-6 sm:pl-10 md:pl-20 lg:pl-36">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium mb-12 md:mb-16 text-primary/90 tracking-tight">
          Our Partners
        </h2>

        <div className="flex flex-wrap md:flex-nowrap justify-start gap-x-10 gap-y-8 md:gap-x-16 md:gap-y-0">
          {partnerSets[currentSet].map((partner, index) =>
            partner ? (
              <motion.div
                key={`${currentSet}-${partner}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={visibleLogos.includes(index) ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
                className="flex-1 min-w-[120px] md:min-w-[180px] text-center text-2xl md:text-3xl font-semibold text-white/80 hover:text-white transition-colors duration-300"
              >
                {partner}
              </motion.div>
            ) : null
          )}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
