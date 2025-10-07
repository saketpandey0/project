import { Instagram, Linkedin, Youtube } from 'lucide-react';
import { WhipsawIcon } from '../whipsawIcon';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black text-white border border-gray-800 rounded-t-4xl">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex md:flex-row flex-col justify-between items-start mb-20">
          <h2 className="text-3xl md:text-4xl font-light max-w-2xl mb-4 leading-tight">
            Transforming vision into reality.
          </h2>
          <button className="bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors">
            Get in touch
          </button>
        </div>

        <div className="border-t border-gray-800 pt-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
            <Link href={"/admin/dashboard"} className="md:col-span-2 cursor-pointer">
              <WhipsawIcon/>
            </Link>

            <nav className="md:col-span-4 grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Work
                </a>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Expertise
                </a>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Latest
                </a>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  The Workshop
                </a>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Futures Report 2025
                </a>
              </div>

              <div className="space-y-4">
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  About
                </a>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Awards
                </a>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Careers
                </a>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Contact
                </a>
              </div>
            </nav>

            <div className="md:col-span-6">
              <form className="flex items-center border-b border-gray-700 pb-2 mb-8">
                <input
                  type="email"
                  placeholder="Sign up for our newsletter"
                  className="flex-1 bg-transparent text-white placeholder-gray-500 outline-none"
                />
                <button
                  type="submit"
                  className="text-gray-300 hover:text-white transition-colors font-medium"
                >
                  Submit
                </button>
              </form>

              <div className="flex gap-6">
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          <div className="text-gray-500 text-sm">
            © 1999-2025 Whipsaw Inc. ·{' '}
            <a href="#" className="underline hover:text-gray-300 transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>

      <div className="fixed bottom-8 right-8">
        <button
          className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors font-bold text-xl"
          aria-label="Scroll to top"
        >
          @
        </button>
      </div>
    </footer>
  );
}
