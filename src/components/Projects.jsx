import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

const projects = [
  {
    title: "Dealsy",
    subtitle: "Multi-Vendor E-commerce Platform",
    description: "Built a complete multi-vendor marketplace serving multiple sellers and thousands of products with real-time notifications, secure payment methods, and live chats.",
    tech: ["React.js", "ASP.NET Core", "SignalR", "Razorpay", "JWT"],
    features: ["Multi-vendor architecture", "Real-time notifications & chat", "Secure payment gateway", "Role-based access control", "Product catalogs management"],
    videoUrl: "https://your-video-link.com/dealsy-demo.mp4", // Or placeholder if needed
    githubUrl: "https://github.com/DealsyProject/Front-end",
    category: "ecommerce"
  },
  {
    title: "MediPulse",
    subtitle: "Healthcare Management Platform",
    description: "A secure and scalable hospital management system for patient records, appointments schedules, billing and logs control.",
    tech: ["React.js", "ASP.NET Core", "SQL Server", "JWT"],
    features: ["Patient data management", "Appointment scheduling", "Secure authentication", "Data encryption", "E-prescriptions log"],
    videoUrl: "https://your-video-link.com/medipulse-demo.mp4",
    githubUrl: "https://github.com/FathimaMajdha/MediPulse-FrontEnd",
    category: "management"
  },
  {
    title: "BookingWay",
    subtitle: "Hotel & Flight Booking System",
    description: "Developed a full-stack travel platform with smart filters search, real-time availability checking, and a seamless checkout process.",
    tech: ["React.js", "Redux", "ASP.NET Core", "Dapper", "Razorpay"],
    features: ["Advanced search & filters", "Real-time availability", "Payment integration", "Google Maps integration", "User bookings dashboard"],
    videoUrl: "/BookingappSample.mp4",
    githubUrl: "https://github.com/FathimaMajdha/BookingWay",
    category: "management"
  },
  {
    title: "PetsFood",
    subtitle: "Pet Food Delivery Website",
    description: "A full-stack e-commerce platform for pet food and supplies delivery. Allows customers to browse products, manage carts, place orders, and track deliveries with a smooth and responsive interface.",
    tech: ["React.js", "ASP.NET Core", "SQL Server", "Tailwind CSS", "JWT", "Razorpay"],
    features: ["Product browsing and search with filters", "Shopping cart and wishlist functionality", "Secure user authentication & authorization", "Razorpay payment integration", "Order placement & tracking"],
    videoUrl: "/petsfood.mp4",
    githubUrl: "https://github.com/FathimaMajdha/Pets",
    category: "ecommerce"
  },
  {
    title: "HabitNow",
    subtitle: "Habit Tracker Web Application",
    description: "A modern and intuitive habit tracking platform that helps users build and maintain positive habits. Features streak tracking, progress calendar visualization, and daily updates.",
    tech: ["React.js", "ASP.NET Core", "SQL Server", "Tailwind CSS", "JWT", "Chart.js", "SignalR"],
    features: ["Add, edit, and manage habits", "Track streaks with calendar heatmaps", "Real-time progress dashboard with Chart.js", "Secure JWT authentication & roles", "Daily habit reminders via SignalR"],
    videoUrl: "https://your-video-link.com/habitnow-demo.mp4",
    githubUrl: "https://github.com/FathimaMajdha/HabitNow",
    category: "utilities"
  }
];

const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'management', label: 'Management' },
  { id: 'utilities', label: 'Utilities' }
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 px-6 relative bg-[#030014]">
      {/* Background radial highlight */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-orange-500/5 blur-[120px]" />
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
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500">Projects</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 mt-4 text-sm md:text-base font-semibold"
          >
            Click on any project to explore its features and watch the live demo video.
          </motion.p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`relative px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeFilter === cat.id
                  ? 'text-white'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {activeFilter === cat.id && (
                <motion.span
                  layoutId="activeFilterBg"
                  className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full -z-10 shadow-lg shadow-orange-500/20"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.title}
              >
                <ProjectCard
                  project={project}
                  onClick={() => setSelectedProject(project)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Video Modal Render */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
