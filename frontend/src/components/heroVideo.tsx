"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"

export default function HeroVideo() {
  const videoContainerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: videoContainerRef,
    offset: ["start end", "center center"],
  })

  const scale = useTransform(scrollYProgress, [0, 1], [0.99, 1.6])

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.6, 1])

  return (
    <div className="w-full h-full mt-4">
      <section
        ref={videoContainerRef}
        className="h-[100vh] bg-black flex items-center justify-center p-4 relative overflow-hidden"
      >
        <motion.div
          className="relative w-full max-w-5xl h-3/4 rounded-3xl shadow-2xl overflow-hidden"
          style={{ scale, opacity }}
        >
          <video className="w-full h-full object-cover" autoPlay loop muted playsInline src={"/video.mp4"} />
        </motion.div>
      </section>
    </div>
  )
}
