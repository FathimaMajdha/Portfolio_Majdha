import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Layers, Lock, Cpu, Database } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  const highlights = [
    {
      icon: Cpu,
      title: "Clean Architecture",
      desc: "Structuring applications with separated concerns, making code testable, maintainable, and easily extendable."
    },
    {
      icon: Database,
      title: "Optimized Database",
      desc: "Proficient in SQL Server, stored procedures optimization, indexing, and the Generic Repository Pattern."
    },
    {
      icon: Lock,
      title: "Security Minded",
      desc: "Implementing secure authentication systems utilizing JWT, refresh tokens, and Role-Based Access Control (RBAC)."
    },
    {
      icon: Layers,
      title: "Full-Stack Control",
      desc: "Connecting high-performance C# backend endpoints with modular, interactive React client-side interfaces."
    }
  ];

  return (
    <section id="about" className="py-24 px-6 relative bg-[#030014] overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 right-10 w-96 h-96 rounded-full bg-orange-500/5 blur-[120px]" />
        <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-amber-500/5 blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto z-10 relative">
        {/* Title */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-6xl font-black tracking-tight"
          >
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500">Me</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Timeline & Professional Profile (7 Columns) */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <motion.h3 variants={itemVariants} className="text-2xl sm:text-3xl font-extrabold text-white">
              My Journey as a Developer
            </motion.h3>

            <motion.p variants={itemVariants} className="text-gray-300 leading-relaxed text-base sm:text-lg">
              I am a passionate Full Stack Developer specializing in building scalable web applications with <strong className="text-orange-400 font-semibold">React.js</strong> on the frontend and <strong className="text-orange-400 font-semibold">.NET (C#)</strong> on the backend. My design philosophy is rooted in clean, modular architecture and highly optimized user experiences.
            </motion.p>

            {/* Timeline Element */}
            <motion.div variants={itemVariants} className="relative pl-6 border-l-2 border-orange-500/30 space-y-8 mt-6">
              
              {/* Event 1 */}
              <div className="relative">
                {/* Dot */}
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#030014] border-2 border-orange-500 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                </div>
                <div>
                  <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded-md">
                    2024 - Present
                  </span>
                  <h4 className="text-lg font-bold text-white mt-1.5 flex items-center gap-2">
                    <BookOpen size={16} className="text-amber-500" />
                    Bridgeon Skillversity, Kerala
                  </h4>
                  <p className="text-sm text-gray-400 font-semibold mt-0.5">Full Stack Development Specialization</p>
                  <p className="text-sm text-gray-300 mt-2">
                    Engaged in intensive hands-on practical training on modern enterprise systems. Built production-ready full-stack applications utilizing ASP.NET Core APIs, Entity Framework Core, SQL Server optimization, and modular React.js client interfaces.
                  </p>
                </div>
              </div>

              {/* Event 2 */}
              <div className="relative">
                {/* Dot */}
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#030014] border-2 border-amber-500 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                </div>
                <div>
                  <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md">
                    Milestones
                  </span>
                  <h4 className="text-lg font-bold text-white mt-1.5 flex items-center gap-2">
                    <Award size={16} className="text-orange-500" />
                    Core Engineering Stats
                  </h4>
                  <p className="text-sm text-gray-300 mt-2">
                    Delivered <strong className="text-white font-semibold">100+ secure RESTful APIs</strong> and wrote <strong className="text-white font-semibold">120+ optimized SQL stored procedures</strong>. Experienced in integrating payment processing (Razorpay), cloud assets uploads (Cloudinary), and persistent real-time modules (SignalR).
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.p variants={itemVariants} className="text-orange-400 font-bold tracking-wide italic mt-6 border-l-4 border-orange-500 pl-4 bg-orange-500/5 py-2.5 rounded-r-xl">
              "Always eager to learn, solve complex engineering problems, and deliver high-performance applications that exceed client expectations."
            </motion.p>
          </motion.div>

          {/* Highlights Grid (5 Columns) */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-5 rounded-2xl glass-panel border border-white/5 hover:border-orange-500/20 shadow-lg flex gap-4 transition-all duration-300 hover:scale-[1.02] hover:bg-white/5 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-white text-base group-hover:text-orange-400 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
