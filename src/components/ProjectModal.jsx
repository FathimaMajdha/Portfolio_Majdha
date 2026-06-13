import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Code, ExternalLink, CheckCircle2 } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const { title, subtitle, description, tech, features, liveDemoUrl, githubUrl } = project;

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const backdropVariants = { hidden: { opacity: 0 }, visible: { opacity: 1 } };
  const modalVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', duration: 0.5 } },
    exit: { opacity: 0, scale: 0.9, y: 20, transition: { duration: 0.3 } }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
      />

      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel border border-white/10 bg-[#070420] shadow-2xl z-10 flex flex-col"
      >
        {/* Header */}
        <div className="flex justify-between items-start p-6 md:p-8 border-b border-white/5 bg-[#09062b]/50">
          <div>
            <h3 className="text-2xl md:text-3xl font-black text-white">{title}</h3>
            <p className="text-sm text-orange-400 font-bold uppercase tracking-wider mt-1">{subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/10 transition-all duration-200"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-8 space-y-8 flex-1">
          {/* Live Demo Button (Prominent) */}
          {liveDemoUrl && (
            <div className="flex justify-center">
              <a
                href={liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-orange-100 to-amber-00 hover:from-orange-200 hover:to-amber-00 text-white rounded-2xl font-bold text-lg shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all hover:scale-105 active:scale-95"
              >
                <Play size={24} />
                View Live Demo
                <ExternalLink size={20} />
              </a>
            </div>
          )}

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
            <div className="md:col-span-7 space-y-6">
              <div>
                <h4 className="text-xs text-gray-400 uppercase tracking-widest font-black mb-3">Project Overview</h4>
                <p className="text-gray-300 text-sm leading-relaxed">{description}</p>
              </div>

              {features && features.length > 0 && (
                <div>
                  <h4 className="text-xs text-gray-400 uppercase tracking-widest font-black mb-4">Key Features</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-300">
                        <CheckCircle2 size={15} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Tech Stack */}
            <div className="md:col-span-5 space-y-6 md:pl-6 md:border-l border-white/5">
              <div>
                <h4 className="text-xs text-gray-400 uppercase tracking-widest font-black mb-4">Tech Stack & Tools</h4>
                <div className="flex flex-wrap gap-2">
                  {tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 text-xs font-bold text-orange-300 bg-orange-500/10 border border-orange-500/20 rounded-lg"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 md:p-8 border-t border-white/5 bg-[#09062b]/30 flex justify-center sm:justify-end">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-2xl font-bold text-sm shadow-md shadow-orange-500/10 hover:shadow-orange-500/25 transition-all hover:scale-[1.02]"
            >
              <Code size={18} />
              View Source Code on GitHub
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </motion.div>
    </div>
  );
}