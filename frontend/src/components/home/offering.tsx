"use client"

import { useScroll, useTransform, motion } from "framer-motion"
import React, { useRef } from "react"
import Image from "next/image"

export default function EmeraldSection() {

    const colorContainerRef = useRef(null);
    const { scrollYProgress: colorScrollYProgress } = useScroll({
        target: colorContainerRef,
        offset: ["start end", "end start"], 
    });

    const backgroundColor = useTransform(
        colorScrollYProgress,
        [0, 0.3, 1], 
        ["#000000", "#091c1a", "#003b35"] 
    );

    return (
        <motion.section 
            ref={colorContainerRef}
            style={{ backgroundColor }} 
            className="min-h-[100vh]"
            >
            <div className="flex flex-col md:flex-row px-8 py-16 md:px-20 lg:px-36 items-center justify-between gap-12">
                <div className="flex flex-col flex-1 items-center md:items-start text-white font-medium text-2xl sm:text-3xl md:text-4xl leading-snug text-center md:text-left">
                    <span className="block">We’ve spent 25+ years</span>
                    <span className="block">helping the world’s most</span>
                    <span className="block">ambitious companies go</span>
                    <span className="block">from vision to market.</span>

                    <button className="mt-8 cursor-pointer rounded-full bg-white text-black hover:bg-neutral-200 font-light py-3 px-6 text-base transition">
                    See our offerings
                    </button>
                </div>

                <div className="flex flex-1 max-w-5xl w-full relative overflow-hidden rounded-2xl shadow-lg group">
                    <Image
                        src="https://cdn.prod.website-files.com/64007488ac2f668174e03bc5/67d2f3e56f18818401a870fc_Whipsaw.jpg"
                        alt="Whipsaw"
                        width={800}
                        height={600}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                </div>
            </div>
        </motion.section>
  )
}
