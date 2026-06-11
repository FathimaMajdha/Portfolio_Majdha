import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Sparkles, Code, Database, ChevronDown } from 'lucide-react';

// StatCounter component to animate the stats when they scroll into view
const StatCounter = ({ value, label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    const numericValue = parseInt(value, 10);
    if (isNaN(numericValue)) {
      setCount(value);
      return;
    }

    let start = 0;
    const end = numericValue;
    const duration = 2.0; // 2 seconds animation
    const totalFrames = 60 * duration;
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const ease = 1 - Math.pow(1 - progress, 4); // easeOutQuart
      const current = Math.floor(ease * end);
      
      setCount(current);

      if (frame >= totalFrames) {
        clearInterval(counter);
        setCount(end);
      }
    }, 1000 / 60);

    return () => clearInterval(counter);
  }, [value, isInView]);

  const suffix = value.toString().includes('+') ? '+' : '';

  return (
    <div ref={ref} className="flex flex-col min-w-[100px]">
      <span className="text-4xl md:text-5xl font-black bg-gradient-to-r from-orange-400 via-amber-500 to-orange-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(249,115,22,0.15)]">
        {count}{suffix}
      </span>
      <span className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-bold">
        {label}
      </span>
    </div>
  );
};

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }
    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  const stats = [
    { value: '120+', label: 'Stored Procedures' },
    { value: '100+', label: 'REST APIs' },
    { value: '1500+', label: 'GitHub Commits' },
    { value: '4+', label: 'Projects' },
    { value: '130+', label: 'LeetCode Solved' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <section 
      id="home" 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden bg-[#030014]"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-1/4 w-[500px] h-[500px] rounded-full bg-orange-600/10 blur-[130px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-10 right-1/4 w-[600px] h-[600px] rounded-full bg-amber-600/10 blur-[150px] animate-pulse" style={{ animationDuration: '12s', animationDelay: '2s' }} />
      </div>

      {/* Dynamic Cursor Light Overlay */}
      <div 
        className="absolute pointer-events-none z-10 w-[600px] h-[600px] rounded-full opacity-40 transition-opacity duration-500 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.1)_0%,transparent_70%)]"
        style={{
          left: mousePosition.x - 300,
          top: mousePosition.y - 300,
        }}
      />

      <div className="max-w-7xl mx-auto w-full z-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Text details */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 space-y-8 text-left"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <Sparkles className="text-orange-400 w-4 h-4 animate-spin-slow" />
            <span className="text-xs font-semibold text-orange-300 tracking-wider uppercase">Open for Opportunities</span>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight leading-[1.05]">
              I BUILD <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-500 to-orange-500 drop-shadow-[0_0_30px_rgba(249,115,22,0.2)]">
                DIGITAL EXPERIENCES
              </span>
            </h1>
            <h2 className="text-2xl sm:text-3xl font-medium text-gray-400">
              that drive results and scale beautifully.
            </h2>
          </motion.div>

          <motion.p variants={itemVariants} className="text-base sm:text-lg text-gray-400 max-w-xl leading-relaxed">
            Full Stack Developer specializing in crafting high-performance, secure web applications with 
            <strong className="text-white font-semibold"> React.js</strong> and 
            <strong className="text-white font-semibold"> ASP.NET Core</strong>. I turn ideas into elegant, modular, and optimized code.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
            <a 
              href="#projects" 
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-2xl font-bold shadow-lg shadow-orange-500/20 hover:shadow-orange-500/35 transition-all hover:scale-[1.03] active:scale-95 duration-300 flex items-center gap-3 group"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 rounded-2xl font-bold backdrop-blur-md transition-all hover:scale-[1.03] active:scale-95 duration-300"
            >
              Let's Connect
            </a>
          </motion.div>

          {/* Stats grid */}
          <motion.div 
            variants={itemVariants} 
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 pt-8 border-t border-white/5"
          >
            {stats.map((stat, i) => (
              <StatCounter key={i} value={stat.value} label={stat.label} />
            ))}
          </motion.div>
        </motion.div>

        {/* Right 3D/Visual details */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', duration: 1.5, delay: 0.4 }}
          className="lg:col-span-5 relative flex justify-center lg:justify-end min-h-[460px] items-center"
        >
          {/* Orbital background orbits */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 sm:w-96 sm:h-96 z-0">
            <div className="absolute inset-0 border-2 border-dashed border-orange-500/10 rounded-full animate-[spin_50s_linear_infinite]" />
            <div className="absolute inset-4 border border-white/5 rounded-full animate-[spin_30s_linear_infinite_reverse]" />
            <div className="absolute inset-12 border border-orange-500/5 rounded-full animate-[spin_20s_linear_infinite]" />
          </div>

          {/* Floating Technology Badges */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute top-110 left-6 sm:left-46 z-30 p-3 rounded-2xl glass-panel flex items-center gap-3 border border-orange-500/20 shadow-xl shadow-black/40"
          >
            <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400">
              <Code size={18} />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-gray-400 font-bold uppercase">Frontend</p>
              <p className="text-xs font-black text-white">React.js</p>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
            className="absolute top-105 left-6 sm:left-96 z-30 p-3 rounded-2xl glass-panel flex items-center gap-3 border border-amber-500/20 shadow-xl shadow-black/40"
          >
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
              <Database size={18} />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-gray-400 font-bold uppercase">Backend</p>
              <p className="text-xs font-black text-white">.NET Core & SQL</p>
            </div>
          </motion.div>

          {/* Glowing background ring */}
          <div className="absolute w-[290px] h-[430px] rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 opacity-20 blur-2xl z-10" />

          {/* Floating Transparent Profile Presentation */}
          <motion.div 
            animate={{ 
              y: [0, -12, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative w-72 h-[420px] sm:w-[320px] sm:h-[460px] flex items-end justify-center z-20 group"
          >
            {/* Ambient Aura Glow behind the person */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-orange-500/20 via-amber-500/10 to-transparent blur-3xl -z-10" />

            {/* Glowing Ring Backdrop */}
            <div className="absolute top-1/2 left-1/2   -translate-x-1/2 -translate-y-1/2 w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-orange-500/20 bg-orange-500/[0.02] shadow-[0_0_50px_rgba(249,115,22,0.05)] -z-10 animate-[pulse_3s_ease-in-out_infinite]" />

            {/* Isolated Person Image */}
            <img 
              src="/profpic.jpeg" 
              alt="Fathima Majdha" 
              className="h-full w-auto;  object-contain select-none drop-shadow-[0_15px_35px_rgba(249,115,22,0.25)] filter brightness-95 group-hover:brightness-105 group-hover:scale-102 transition-all duration-300" 
            />

            {/* Minimal floating name tag */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 p-4 rounded-2xl glass-panel border border-white/10 shadow-xl backdrop-blur-md w-[85%] text-left group-hover:border-orange-500/30 transition-all duration-300">
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <p className="text-xs font-bold text-white tracking-wide">Fathima Majdha</p>
              </div>
              <p className="text-orange-400 font-extrabold text-[10px] mt-0.5 uppercase tracking-wider">Full Stack Developer</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity z-20">
        <span className="text-[10px] tracking-[0.25em] text-gray-400 uppercase font-black">Scroll down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-orange-400" />
        </motion.div>
      </div>
    </section>
  );
}
