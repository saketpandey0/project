import { Navbar } from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer"
import { HoverCarousel } from "@/components/home/hoverCarousel";
import ValueGrid from "@/components/home/valueGrid";

const Expertise = () => {


  return (
    <div className="min-h-screen min-w-full bg-white">
      <Navbar theme="dark" />

        <section className="flex justify-start items-start px-6 sm:px-6 md:pl-12 lg:pl-20 flex-1 my-20">
            <div className="p-8 sm:p-10 max-w-4xl">
            <h1 className="text-black font-medium leading-tight">
                <span className="block font-medium text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[80px]">
                    Design and human insight, seamlessly integrated.
                </span>
            </h1>
            </div>
        </section>
            <ValueGrid />
        <div className="py-12 md:py-16 my-12 md:my-20">
            <HoverCarousel />
        </div>
        <Footer />
    </div>
  );
};

export default Expertise;