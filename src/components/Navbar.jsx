import React from 'react';
import { Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800/50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo Text Fixed with Amber Color */}
        <a href='#hero'><div className="text-xl font-bold tracking-wider text-amber-500">
          ATUL<span className="text-white">DESIGNS</span>
        </div></a>
        
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-400">
          <a href="#hero" className="hover:text-white transition-colors duration-200">Home</a>
          <a href="#services" className="hover:text-white transition-colors duration-200">Services</a>
          <a href="#work" className="hover:text-white transition-colors duration-200">Recent Work</a>
          <a href="#contact" className="hover:text-white transition-colors duration-200">Contact</a>
        </nav>

        <div className="flex items-center gap-4">
          {/* Button Background Fixed with Amber Color */}
          <a 
            href="https://wa.me/916394227335"
            target='_blank'
            rel='noopener noreferrer' 
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold bg-amber-500 text-black rounded-full hover:bg-yellow-500 transform hover:-translate-y-0.5 transition-all duration-200 active:translate-y-0"
          >
            Get Free Mockup
          </a>
          <button className="md:hidden text-gray-400 hover:text-white">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
