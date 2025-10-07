import { Navbar } from "@/components/layout/Navbar"
import HeroVideo from "@/components/home/heroVideo"
import Products from "@/components/products"
import EmeraldSection from "@/components/home/offering"
import Blog from "@/components/blog"
import PartnersSection from "@/components/home/partnerSection"
import Footer from "@/components/layout/Footer"
import {ScrollBackground} from "@/components/home/scrollBackground"
import {Section} from "@/components/home/section"

export default function Home() {
  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Navbar />

        <section className="flex justify-start items-start px-6 sm:px-10 md:pl-20 lg:pl-36 flex-1 my-20">
            <div className="p-8 sm:p-10 max-w-4xl">
              <h1 className="text-white font-medium leading-tight">
                  <span className="block font-medium text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[112px]">
                    Design & build what others only imagine
                  </span>
              </h1>
            </div>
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
      <ScrollBackground>
        <Section>
          <EmeraldSection />
        </Section>
      </ScrollBackground>

      <PartnersSection />

      <Blog />

      <Footer/>

    </div>
  )
}
