import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import About from './About';
import Projects from './Projects';
import Skills from './Skills';
import Contact from './Contact';
import Footer from './Footer';

export default function Portfolio() {
  const [mousePosition, setMousePosition] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="relative bg-[#030014] text-white overflow-hidden min-h-screen">
      {/* Global Interactive Ambient Mouse Glow */}
      <div
        className="fixed w-[600px] h-[600px] pointer-events-none -z-10 opacity-30 transition-opacity duration-300 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.12)_0%,transparent_70%)]"
        style={{
          left: mousePosition.x - 300,
          top: mousePosition.y - 300,
        }}
      />

      {/* Sticky Top Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>

      {/* Footer copyright and navigation */}
      <Footer />
    </div>
  );
}