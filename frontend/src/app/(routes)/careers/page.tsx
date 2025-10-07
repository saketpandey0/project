import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { HoverCarousel } from "@/components/home/hoverCarousel";
import ValueGrid from "@/components/home/valueGrid";
import BenefitsSection from "@/components/Benifits";

const Careers = () => {
  return (
    <div className="min-h-screen w-full bg-white">
      <Navbar theme="dark" />

      {/* Hero Section */}
      <section className="flex justify-start items-start px-6 sm:px-8 md:pl-12 lg:pl-20 my-20">
        <div className="p-8 sm:p-10 max-w-4xl">
          <h1 className="text-black font-medium leading-tight">
            <span className="block font-medium text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[80px]">
              Join our studio in San Francisco.
            </span>
          </h1>
        </div>
      </section>

      {/* Hero Image */}
      <div className="relative w-full h-[100vh]">
        <Image
          src="https://cdn.prod.website-files.com/64007488ac2f668174e03bc5/6635fd4e87385615246fe0a6__E7A4079-p-2000.jpg"
          alt="Studio in San Francisco"
          fill
          className="object-cover"
          priority
        />
      </div>

      <BenefitsSection />

      <Footer />
    </div>
  );
};  

export default Careers;
