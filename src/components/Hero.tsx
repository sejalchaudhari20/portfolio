/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Download, ArrowRight } from 'lucide-react';
import TypingText from './TypingText';

interface HeroProps {
  onStartChat: () => void;
  onExploreProjects: () => void;
}

export default function Hero({ onStartChat, onExploreProjects }: HeroProps) {
  // Framer motion animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/Sejal_Chaudhari_Resume.pdf';
    link.download = 'Sejal_Chaudhari_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="hero-section" className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24 bg-bg-obsidian">
      
      {/* Background ambient glow matching screenshot */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-1/4 -right-1/4 w-[1000px] h-[1000px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-center">
          
          {/* Hero Left: Text Content and Action buttons */}
          <motion.div 
            className="lg:col-span-6 space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants}>
              <h3 className="text-primary font-bold text-lg mb-4 flex items-center gap-2">
                Hello, I'm <span className="text-2xl">👋</span>
              </h3>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-[50px] font-extrabold tracking-tight leading-[1.1] text-text-platinum">
                <TypingText text="Senior Web Developer" className="block mb-2" delay={0.1} />
                <TypingText text="Front-End Developer" className="block text-primary" delay={0.35} />
              </h1>
            </motion.div>

            <motion.div variants={itemVariants}>
              <p className="mt-6 text-base sm:text-lg text-text-pewter max-w-lg leading-relaxed font-medium">
               I create responsive, pixel-perfect web experiences that combine thoughtful UI design, clean frontend development and scalable code.
              </p>
            </motion.div>

            <motion.div variants={itemVariants}>
              <p className="mt-6 text-base sm:text-lg text-text-pewter max-w-lg leading-relaxed font-medium">
                10+ Years Experience · Front-End Development · UI Implementation · Team Leadership
              </p>
            </motion.div>

            {/* Action buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
              <button 
                onClick={onExploreProjects} 
                className="bg-primary hover:bg-hover-gold text-white px-8 py-3.5 rounded-xl font-bold transition-all   flex items-center gap-2 cursor-pointer"
              >
                View My Work <ArrowRight className="w-4 h-4 ml-1" />
              </button>
              <button 
                onClick={handleDownloadCV} 
                className="bg-surface-slate text-primary border border-primary/20 hover:border-primary/50 hover:bg-primary/5 px-8 py-3.5 rounded-xl font-bold transition-all flex items-center gap-2  cursor-pointer"
              >
                Download CV <Download className="w-4 h-4 ml-1" />
              </button>
            </motion.div>

            {/* Tech Stack Icons */}
            {/*
            <motion.div variants={itemVariants} className="pt-8">
              <p className="text-xs font-bold text-text-pewter/60 uppercase tracking-widest mb-4">TECH I WORK WITH</p>
              <div className="flex flex-wrap gap-3">
                {/* Custom Tech Badges mimicking screenshot *\/}
                <div className="w-12 h-12 bg-white rounded-xl  border border-border-chrome/50 flex items-center justify-center">
                  <span className="text-[#E34F26] font-display font-extrabold text-2xl">5</span>
                </div>
                <div className="w-12 h-12 bg-white rounded-xl  border border-border-chrome/50 flex items-center justify-center">
                  <span className="text-[#1572B6] font-display font-extrabold text-2xl">3</span>
                </div>
                <div className="w-12 h-12 bg-[#F7DF1E]/10 rounded-xl  border border-[#F7DF1E]/30 flex items-center justify-center">
                  <span className="text-[#000000] font-display font-bold text-lg bg-[#F7DF1E] px-1.5 rounded-sm">JS</span>
                </div>
                <div className="w-12 h-12 bg-white rounded-xl  border border-border-chrome/50 flex items-center justify-center">
                  <span className="text-[#7952B3] font-display font-extrabold text-2xl">B</span>
                </div>
                <div className="w-12 h-12 bg-white rounded-xl  border border-border-chrome/50 flex items-center justify-center">
                  <span className="text-[#DD0031] font-display font-extrabold text-2xl">A</span>
                </div>
                <div className="w-12 h-12 bg-white rounded-xl  border border-border-chrome/50 flex items-center justify-center">
                  <span className="text-[#21759B] font-display font-extrabold text-2xl">W</span>
                </div>
                <div className="w-12 h-12 bg-white rounded-xl  border border-border-chrome/50 flex items-center justify-center">
                  <span className="text-text-pewter/40 font-display font-extrabold text-xl pb-2">...</span>
                </div>
              </div>
            </motion.div>
            */}
          </motion.div>

          {/* Hero Right: Abstract Graphic matching screenshot */}
          <motion.div 
            className="lg:col-span-6 relative flex items-center justify-center h-[500px]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            {/* Background elements */}
            <div className="absolute w-[280px] h-[280px] bg-primary/20 rounded-[40px] rotate-[20deg] right-10 top-10" />
           
            <div className="absolute w-[180px] h-[400px] bg-gradient-to-t from-transparent via-primary/10 to-transparent -rotate-45 right-32" />
            
            {/* Dots Grid Top Left */}
            <div className="absolute top-8 left-16 grid grid-cols-4 gap-2.5 opacity-40">
              {[...Array(16)].map((_, i) => <div key={`dot1-${i}`} className="w-1 h-1 rounded-full bg-primary" />)}
            </div>
            
            {/* Dots Grid Bottom Right */}
            <div className="absolute bottom-4 right-8 grid grid-cols-3 gap-2.5 opacity-60">
              {[...Array(9)].map((_, i) => <div key={`dot2-${i}`} className="w-1.5 h-1.5 rounded-full bg-primary" />)}
            </div>

            {/* Center Main Circle */}
            <div className="relative z-10 w-64 h-64 bg-white rounded-full )] flex items-center justify-center">
              <span className="text-[80px] font-mono font-bold text-primary tracking-tighter ml-2">
                &lt;/&gt;
              </span>
            </div>

            {/* Floating Component Snippet 1 (Bottom Left) */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute z-20 bottom-12 left-4 w-36 bg-white rounded-2xl  p-4 border border-border-chrome/40"
            >
              <div className="w-6 h-1.5 bg-primary/30 rounded-full mb-3" />
              <div className="w-24 h-1.5 bg-text-pewter/15 rounded-full mb-2" />
              <div className="w-16 h-1.5 bg-text-pewter/15 rounded-full mb-2 ml-3" />
              <div className="w-12 h-1.5 bg-primary/50 rounded-full mb-2 ml-3" />
              <div className="w-20 h-1.5 bg-text-pewter/15 rounded-full mb-2" />
            </motion.div>

            {/* Floating Component Snippet 2 (Middle Right) */}
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 1 }}
              className="absolute z-20 top-[45%] -right-4 w-32 bg-white rounded-2xl  p-3 border border-border-chrome/40 flex items-center gap-3"
            >
              <div className="w-4 h-4 bg-emerald-400/80 rounded-full shrink-0 )]" />
              <div className="flex-1 space-y-2">
                <div className="w-full h-1.5 bg-text-pewter/20 rounded-full" />
                <div className="w-2/3 h-1.5 bg-text-pewter/15 rounded-full" />
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
