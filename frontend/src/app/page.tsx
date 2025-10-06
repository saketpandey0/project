import { Navbar } from "@/components/layout/Navbar"
import HeroVideo from "@/components/heroVideo"
import Products from "@/components/products"
import EmeraldSection from "@/components/offering"
import Blog from "@/components/blog"
import PartnersSection from "@/components/partnerSection"
import Footer from "@/components/layout/Footer"


export default function Home() {
  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Navbar />

      <section className="flex px-6 sm:px-10 md:pl-20 lg:pl-36 flex-1">
        <h1 className="flex flex-col justify-start text-white font-medium my-12 sm:my-16 md:my-20 leading-tight">
          <span className="block font-medium text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[112px]">
            Design & build what
          </span>
          <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[112px] mt-2">
            others only imagine
          </span>
        </h1>
      </section>

      <HeroVideo />

      <section className="px-6 sm:px-10 md:px-20 lg:px-36 py-12 md:py-16 my-12 md:my-20">
        <h2 className="flex flex-col items-center justify-center text-white font-medium text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-[64px] leading-snug text-center">
          <span className="block">We turn insight into</span>
          <span className="block">impact across physical,</span>
          <span className="block">digital and brand</span>
          <span className="block">experiences</span>
          <button className="cursor-pointer rounded-full text-black hover:bg-neutral-200 bg-gray-50 font-light py-[12px] mt-8 px-6 text-[16px]">
            See our work
          </button>
        </h2>
      </section>

      <section className="flex flex-col px-6 sm:px-10 md:pl-20 lg:pl-36 flex-1">
        <Products />
      </section>

      {/* gradient transition into emerald section */}
      {/* <div className="h-32 bg-gradient-to-b from-black to-oklch(37.8% 0.077 168.94)" /> */}

      {/* animated emerald section */}
      <EmeraldSection />

      <PartnersSection />

      <Blog />

      <Footer/>

    </div>
  )
}
