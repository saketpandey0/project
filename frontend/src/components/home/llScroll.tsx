"use client";
import { useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export const ParallaxScroll = () => {
    const gridRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        container: gridRef,
        offset: ["start start", "end start"],
    });


    const images = [
        {
            src: "https://cdn.prod.website-files.com/6408a1a780c7da2f8396b3e8/687f20efadf81f1103773264_Throne_Thumbnail_Square.png",
            title: "Throne",
            subtitle: "Designing the Future of Gut Health"
        },
        {
            src: "https://cdn.prod.website-files.com/6408a1a780c7da2f8396b3e8/6823d4a560513466a6e77b57_nVent_Home_Feature.jpg",
            title: "nVent",
            subtitle: "Industrial Iot Platform"
        },
        {
            src: "https://cdn.prod.website-files.com/6408a1a780c7da2f8396b3e8/689eb265f8c80479f5dab0e9_Artemis_Square.png",
            title: "Artemis",
            subtitle: "Revolutionizing Space Exploration"
        },
        {
            src: "https://cdn.prod.website-files.com/6408a1a780c7da2f8396b3e8/65e24193778e20711e804733_Aescape_Thumbnail_01.jpg",
            title: "Aescape",
            subtitle: "Transforming Healthcare with AI"
        },
        {
            src: "https://cdn.prod.website-files.com/6408a1a780c7da2f8396b3e8/641314e9c3de728279a77f74_Cheetah.png",
            title: "Cheetah",
            subtitle: "The Future of Logistics"
        },
        {
            src: "https://cdn.prod.website-files.com/6408a1a780c7da2f8396b3e8/64b84ac66aeb7c91e1f72312_Beacon_Thumbnail_1.png",
            title: "Beacon",
            subtitle: "Illuminating the Path to Innovation"
        },
        {
            src: "https://cdn.prod.website-files.com/6408a1a780c7da2f8396b3e8/6413149dd6c96307b469f98d_PacBio.png",
            title: "PacBio",
            subtitle: "Revolutionizing Genomics"
        },
        {
            src: "https://cdn.prod.website-files.com/6408a1a780c7da2f8396b3e8/65df8e75129b6f6bb4dd5e9b_Kabata_Thumbnail-p-2000.jpg",
            title: "Kabata",
            subtitle: "Revolutionizing Healthcare"
        },
        {
            src: "https://cdn.prod.website-files.com/6408a1a780c7da2f8396b3e8/65dfbef9553b6823b6f17334_Fluidigm_Thumb.jpg",
            title: "Fluidigm",
            subtitle: "Empowering Genomic Research"
        },
        {
            src: "https://cdn.prod.website-files.com/6408a1a780c7da2f8396b3e8/65dfa4d67f26272b054286e0_IG_TCL_1%20(1)-p-2000.jpg",
            title: "IG TCL",
            subtitle: "Innovative Technology for a Connected World"
        },
        {
            src: "https://cdn.prod.website-files.com/6408a1a780c7da2f8396b3e8/64bed962d47267283cb2d865_Chromecast_Thumbnail.png",
            title: "Chromecast",
            subtitle: "Streaming Made Simple"
        }
    ]

    const translateFirst = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const translateSecond = useTransform(scrollYProgress, [0, 1], [0, 200]);

    const two = Math.ceil(images.length / 2);

    const firstPart = images.slice(0, two);
    const secondPart = images.slice(two, 2 * two);

    return (
        <div
            className={cn("h-[60rem] bg-red-400 items-start overflow-y-auto scrollbar-hide scroll-smooth cursor-pointer")}
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            ref={gridRef}
        >
            <div
                className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-2 items-start  max-w-7xl mx-auto gap-10 py-40 px-10"
                ref={gridRef}
            >
                <div className="grid gap-10">
                    {firstPart.map((el, idx) => (
                        <motion.div
                            className="flex flex-col"
                            style={{ y: translateFirst }}
                            key={"grid-1" + idx}
                        >
                            <Image
                                src={el.src}
                                className="h-80 w-full object-cover object-left-top rounded-lg gap-10 !m-0 !p-0"
                                height={400}
                                width={400}
                                alt={el.title}
                                priority
                            />
                            <h1 className="text-black font-bold text-2xl leading-tight py-1 ">{el.title}</h1>
                            <p className="text-neutral-500 text-2xl">{el.subtitle}</p>
                        </motion.div>
                    ))}
                </div>
                <div className="grid gap-10">
                    {secondPart.map((el, idx) => (
                        <motion.div
                            className="flex flex-col"
                            style={{ y: translateSecond }} key={"grid-2" + idx}>
                            <Image
                                src={el.src}
                                className="h-80 w-full object-cover object-left-top rounded-lg gap-10 !m-0 !p-0"
                                height="400"
                                width="400"
                                alt="thumbnail"
                            />
                            <h1 className="text-black font-bold text-2xl leading-tight py-1 ">{el.title}</h1>
                            <p className="text-neutral-500 text-2xl">{el.subtitle}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};
