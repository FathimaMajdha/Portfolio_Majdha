import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="relative bg-[#030014] border-t border-white/5 py-12 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Logo and Tagline */}
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-1.5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
              <span className="font-extrabold text-sm text-white">FM</span>
            </div>
            <span className="font-bold text-sm tracking-wide text-white">Fathima Majdha</span>
          </div>
          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
            Full Stack Developer • React.js & ASP.NET Core
          </p>
        </div>

        {/* Copyright */}
        <div className="text-xs text-gray-500 font-semibold text-center">
          &copy; {new Date().getFullYear()} Fathima Majdha. All rights reserved.
        </div>

        {/* Scroll back to top */}
        <button
          onClick={scrollToTop}
          className="flex items-center justify-center p-3 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:border-orange-500/20 hover:bg-orange-500/10 hover:text-orange-400 transition-all duration-300 cursor-pointer shadow-lg"
          aria-label="Scroll to top"
        >
          <ArrowUp size={16} />
        </button>

      </div>
    </footer>
  );
}
