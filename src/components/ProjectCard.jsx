import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ShoppingBag, HeartPulse, Plane, CheckSquare, Github, Play } from 'lucide-react';

// Returns a category icon for visual excellence
const getCategoryIcon = (subtitle = "") => {
  const sub = subtitle.toLowerCase();
  if (sub.includes('commerce') || sub.includes('delivery')) {
    return <ShoppingBag className="w-5 h-5 text-orange-400" />;
  }
  if (sub.includes('health')) {
    return <HeartPulse className="w-5 h-5 text-rose-400" />;
  }
  if (sub.includes('booking') || sub.includes('flight')) {
    return <Plane className="w-5 h-5 text-sky-400" />;
  }
  return <CheckSquare className="w-5 h-5 text-amber-400" />;
};

export default function ProjectCard({ project }) {
  const { title, subtitle, description, tech, githubUrl, videoUrl } = project;

  const handleCodeClick = (e) => {
    e.stopPropagation();
    if (githubUrl) {
      window.open(githubUrl, '_blank');
    }
  };

  const handleVideoClick = (e) => {
    e.stopPropagation();
    if (videoUrl) {
      window.open(videoUrl, '_blank');
    }
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group relative rounded-3xl p-6 md:p-8 glass-panel border border-white/5 hover:border-orange-500/20 shadow-xl overflow-hidden transition-all duration-300 bg-gradient-to-br from-white/[0.02] to-transparent"
    >
      {/* Background Hover Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Decorative top right accent line */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-orange-500/10 to-transparent rounded-bl-full opacity-50 pointer-events-none" />

      {/* Header section */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-orange-500/10 group-hover:border-orange-500/20 transition-all duration-300">
            {getCategoryIcon(subtitle)}
          </div>
          <div>
            <h3 className="text-2xl font-black text-white group-hover:text-orange-400 transition-colors duration-300">
              {title}
            </h3>
            <p className="text-xs text-orange-400/90 font-bold uppercase tracking-wider mt-0.5">
              {subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-300 text-sm leading-relaxed mb-6 line-clamp-3 group-hover:text-gray-200 transition-colors">
        {description}
      </p>

      {/* Tech Stack Badges */}
      <div className="flex flex-wrap gap-1.5 mb-8">
        {tech.slice(0, 5).map((t, idx) => (
          <span
            key={idx}
            className="px-2.5 py-1 text-[10px] font-bold text-gray-300 bg-white/5 border border-white/5 rounded-md group-hover:border-orange-500/10 group-hover:bg-orange-500/5 transition-all duration-300"
          >
            {t}
          </span>
        ))}
        {tech.length > 5 && (
          <span className="px-2.5 py-1 text-[10px] font-bold text-gray-400 bg-white/5 border border-white/5 rounded-md">
            +{tech.length - 5} more
          </span>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4 border-t border-white/5">
        {githubUrl && (
          <motion.button
            onClick={handleCodeClick}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white rounded-xl font-bold text-xs transition-all shadow-md"
          >
            <Github size={16} />
            <span>Code</span>
          </motion.button>
        )}
        
        {videoUrl && (
          <motion.button
            onClick={handleVideoClick}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-xl font-bold text-xs transition-all shadow-md shadow-orange-500/10"
          >
            <Play size={16} />
            <span>Video Demo</span>
          </motion.button>
        )}
        
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-gray-400 group-hover:text-orange-400 group-hover:border-orange-500/20 transition-all duration-300">
          <ExternalLink size={14} />
        </div>
      </div>
    </motion.div>
  );
}