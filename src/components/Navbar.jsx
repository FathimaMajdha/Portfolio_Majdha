import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';

const navItems = ['Home', 'About', 'Projects', 'Skills'];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      // Background blur transition
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Active section highlighting
      const sections = navItems.map(item => document.getElementById(item.toLowerCase()));
      const scrollPosition = window.scrollY + 150;

      for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(navItems[i].toLowerCase());
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, item) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.getElementById(item.toLowerCase());
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'py-4 bg-black/60 backdrop-blur-xl border-b border-white/5' 
          : 'py-6 bg-transparent border-b border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <a 
            href="#home" 
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-200 to-amber-00 flex items-center justify-center shadow-lg shadow-orange-100/20 group-hover:shadow-orange-200/40 transition-all duration-300">
              <span className="font-extrabold text-xl text-white tracking-wider">FM</span>
            </div>
            <span className="font-bold text-lg hidden sm:block tracking-wide bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent group-hover:text-orange-100 transition-colors">
              Fathima Majdha
            </span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const lowerItem = item.toLowerCase();
              const isActive = activeSection === lowerItem;
              return (
                <a
                  key={item}
                  href={`#${lowerItem}`}
                  onClick={(e) => handleLinkClick(e, item)}
                  className="relative px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-white/5 rounded-lg border border-white/5"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className={`relative z-10 ${isActive ? 'text-orange-200 font-semibold' : ''}`}>
                    {item}
                  </span>
                </a>
              );
            })}
          </div>

          {/* Hire Me CTA Button */}
          <div className="hidden md:block">
            <a 
              href="#contact" 
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="relative inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-orange-200 to-amber-00 text-white rounded-full font-semibold text-sm shadow-md shadow-orange-100/25 hover:shadow-orange-200 transition-all hover:scale-105 active:scale-95 duration-300"
            >
              <Sparkles size={14} className="animate-pulse" />
              <span>Let's Connect</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md md:hidden"
            />

            {/* Sidebar menu */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-4/5 max-w-sm z-50 bg-[#070519] border-l border-white/10 p-8 flex flex-col justify-between md:hidden"
            >
              <div>
                <div className="flex justify-between items-center mb-10">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-200 to-amber-00 flex items-center justify-center">
                    <span className="font-extrabold text-xl text-white">FM</span>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="flex flex-col gap-4">
                  {navItems.map((item, index) => {
                    const lowerItem = item.toLowerCase();
                    const isActive = activeSection === lowerItem;
                    return (
                      <motion.a
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        key={item}
                        href={`#${lowerItem}`}
                        onClick={(e) => handleLinkClick(e, item)}
                        className={`text-lg py-2 border-b border-white/5 transition-colors ${
                          isActive 
                            ? 'text-orange-200 font-bold border-orange-500/20' 
                            : 'text-gray-300 hover:text-white'
                        }`}
                      >
                        {item}
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col gap-4"
              >
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  className="w-full py-4 text-center bg-gradient-to-r from-orange-200 to-amber-00 text-white rounded-2xl font-bold shadow-lg shadow-orange-100/20 flex items-center justify-center gap-2"
                >
                  <Sparkles size={18} />
                  <span>Let's Connect</span>
                </a>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
