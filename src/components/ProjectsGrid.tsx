/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { PROJECTS } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, ArrowUpRight, Code, Layers, FileCode, Sparkles, X } from 'lucide-react';
import TypingText from './TypingText';

export default function ProjectsGrid() {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const sortedProjects = [...PROJECTS].sort((a, b) => {
    // Sort projects with demoUrl to the top
    if (a.demoUrl && !b.demoUrl) return -1;
    if (!a.demoUrl && b.demoUrl) return 1;
    return 0;
  });

  // Map project ID to its generated screenshot asset
  const getProjectImage = (project: any) => {
    return project.image || '/projects/Portfolio.png';
  };

  return (
    <section id="works-section" className="py-20 bg-bg-obsidian border-b border-border-chrome/60">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="flex items-center space-x-2 text-primary font-bold text-sm tracking-widest uppercase mb-4">
            <span className="w-8 h-[1px] bg-primary/40"></span>
            <Sparkles className="w-4 h-4" />
            <span>My Portfolio</span>
            <span className="w-8 h-[1px] bg-primary/40"></span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-text-platinum mb-4">
            <TypingText text="Recent Works" />
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-6"></div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-text-pewter font-light text-lg max-w-2xl text-center"
          >
            A curated collection of production builds engineered for <span className="text-primary font-medium">elite rendering performance</span>, state optimization, and clean architectural schemas.
          </motion.p>
        </div>

        {/* Works Grid with premium mockup display */}
        <motion.div 
          layout
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {sortedProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setLightboxImage(getProjectImage(project))}
                className="group flex flex-col justify-between rounded-3xl border-2 border-border-chrome bg-surface-slate overflow-hidden  hover:border-primary/50  transition-colors duration-300 cursor-pointer"
              >
                {/* Mockup Image Header with Overlay */}
                <div className="relative aspect-video overflow-hidden bg-bg-obsidian border-b border-border-chrome">
                  <img
                    src={getProjectImage(project)}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-all duration-[3000ms] ease-in-out select-none group-hover:object-bottom"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle dark purple hover vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-obsidian via-bg-obsidian/30 to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
                  
                  {/* Category overlay badge */}
                  <div className="absolute top-4 left-4">
                    <span className="rounded-full bg-bg-obsidian/80 backdrop-blur-md border border-primary/30 px-3.5 py-1 text-[9px] font-bold text-primary uppercase tracking-widest">
                      {project.category}
                    </span>
                  </div>

                  {/* Diagonal hover action arrow */}
                  <div className="absolute bottom-4 right-4 h-10 w-10 bg-gradient-to-tr from-primary to-hover-gold text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300">
                    <ArrowUpRight className="h-4.5 w-4.5" />
                  </div>
                </div>

                {/* Simplified Info and content section */}
                <div className="p-6 bg-surface-slate flex flex-col justify-center">
                  <h3 className="font-display text-lg font-bold text-text-platinum group-hover:text-primary transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-sm text-text-pewter font-medium">
                      {project.category}
                    </p>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:text-hover-gold transition-colors"
                      >
                        Live Site <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={() => setLightboxImage(null)}
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={lightboxImage}
              alt="Project Preview"
              className="max-w-full max-h-[90vh] object-contain rounded-lg "
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
