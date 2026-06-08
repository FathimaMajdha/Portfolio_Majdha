import React from 'react';
import { motion } from 'framer-motion';
import { Code2, LayoutTemplate, Database, Cpu } from 'lucide-react';

const skillCategories = [
  {
    icon: Cpu,
    title: "Backend Development",
    color: "from-orange-500/10 to-amber-500/5",
    borderColor: "group-hover:border-orange-500/30",
    iconColor: "text-orange-400 bg-orange-500/10",
    skills: ["C#", "ASP.NET Core Web API", "ASP.NET MVC", "RESTful APIs", "Entity Framework Core", "Dapper", "LINQ", "ADO.NET", "SignalR", "Serilog", "Clean Architecture", "JWT Authentication", "Unit Testing"]
  },
  {
    icon: LayoutTemplate,
    title: "Frontend Development",
    color: "from-sky-500/10 to-indigo-500/5",
    borderColor: "group-hover:border-sky-500/30",
    iconColor: "text-sky-400 bg-sky-500/10",
    skills: ["React.js", "JavaScript (ES6+)", "Redux Toolkit", "Tailwind CSS", "Bootstrap", "HTML5", "CSS3", "Axios", "Framer Motion"]
  },
  {
    icon: Database,
    title: "Database Systems",
    color: "from-emerald-500/10 to-teal-500/5",
    borderColor: "group-hover:border-emerald-500/30",
    iconColor: "text-emerald-400 bg-emerald-500/10",
    skills: ["MS SQL Server", "MySQL", "Stored Procedures", "Query Optimization", "EF Core Migrations", "Generic Repository Pattern", "MonsterAsp.Net Tool", "ER Diagrams"]
  },
  {
    icon: Code2,
    title: "Tools & Integrations",
    color: "from-rose-500/10 to-purple-500/5",
    borderColor: "group-hover:border-rose-500/30",
    iconColor: "text-rose-400 bg-rose-500/10",
    skills: ["Git & GitHub", "Swagger UI", "Razorpay Payment", "Cloudinary Storage", "Google Maps API", "IIS Hosting", "Figma Design", "Vercel Deployment", "Render (Docker)", "Hostinger Hosting", "Hostinger Domain Purchasing", "SEO Basics", "SDLC"]
  }
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 }
    }
  };

  const skillTagVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { type: 'spring', stiffness: 200, damping: 12 }
    }
  };

  return (
    <section id="skills" className="py-24 px-6 relative bg-[#030014] overflow-hidden">
      {/* Background Blurs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-1/3 left-10 w-96 h-96 rounded-full bg-orange-600/5 blur-[120px]" />
        <div className="absolute top-1/4 right-10 w-80 h-80 rounded-full bg-sky-500/5 blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto z-10 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black tracking-tight"
          >
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500">Expertise</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 mt-4 text-sm md:text-base font-semibold"
          >
            My toolbelt and engineering capability stack across backend, frontend, and databases.
          </motion.p>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Categories Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skillCategories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                className={`group rounded-3xl p-6 md:p-8 glass-panel border border-white/5 hover:bg-gradient-to-br ${cat.color} transition-all duration-500 hover:scale-[1.01]`}
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${cat.iconColor}`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl md:text-2xl font-black text-white group-hover:text-white transition-colors duration-300">
                    {cat.title}
                  </h3>
                </div>

                {/* Skill tag list */}
                <motion.div 
                  className="flex flex-wrap gap-2"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ staggerChildren: 0.04, delayChildren: 0.1 }}
                >
                  {cat.skills.map((skill, j) => (
                    <motion.span
                      variants={skillTagVariants}
                      whileHover={{ scale: 1.05, y: -2 }}
                      key={j}
                      className="px-3.5 py-1.5 text-xs font-bold text-gray-300 bg-white/[0.03] border border-white/5 rounded-xl hover:text-white hover:bg-white/10 hover:border-white/15 transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}