/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EXPERIENCES } from '../data';
import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Sparkles } from 'lucide-react';
import TypingText from './TypingText';

export default function ExperienceTimeline() {
  // Mock education history customized for Sejal's profile
  const educations = [
    {
      id: 'edu1',
      duration: 'Completed in 2015',
      course: 'Bachelor of Technology (B.Tech) Computer Engineering',
      institution: 'Sardar Vallabhbhai National Institute of Technology (SVNIT), Surat',
      description: ''
    }
  ];

  // Framer motion variants
  const colVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] as const } 
    }
  };

  return (
    <section id="resume-section" className="py-20 bg-surface-slate border-b border-border-chrome/60">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="flex items-center space-x-2 text-primary font-bold text-sm tracking-widest uppercase mb-4">
            <span className="w-8 h-[1px] bg-primary/40"></span>
            <Sparkles className="w-4 h-4" />
            <span>My Journey</span>
            <span className="w-8 h-[1px] bg-primary/40"></span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-text-platinum mb-4">
            <TypingText text="Experience & Education" />
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-6"></div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-text-pewter font-light text-lg max-w-2xl text-center"
          >
            A timeline of my professional roles and academic background, shaping my <span className="text-primary font-medium">expertise as a developer</span>.
          </motion.p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          
          {/* Column 1: My Experience */}
          <motion.div 
            variants={colVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="relative border-l-2 border-white/10 ml-4 sm:ml-6 space-y-12 py-4"
          >
            {/* Experience list of cards */}
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                className="group relative pl-8 sm:pl-10"
              >
                {/* Icon */}
                <div className="absolute -left-[24px] top-0 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white ring-8 ring-bg-obsidian transition-transform group-hover:scale-110 duration-300">
                  <Briefcase className="h-5 w-5" />
                </div>

                {/* Date Badge */}
                <div className="mb-3">
                  <span className="inline-block rounded-full bg-surface-slate px-4 py-1 text-xs font-bold text-text-platinum uppercase tracking-wider border border-white/10">
                    {exp.duration}
                  </span>
                </div>

                {/* Role & Company */}
                <h3 className="font-display text-base sm:text-lg font-bold uppercase tracking-wide text-text-platinum mb-2 transition-colors">
                  {exp.role} <span className="text-text-pewter/50 font-normal mx-2">—</span> <span className="text-text-pewter">{exp.company}</span>
                </h3>

                {/* Description */}
                <p className="text-sm text-text-pewter font-light leading-relaxed">
                  {exp.description.join(' ')}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Column 2: My Education */}
          <motion.div 
            variants={colVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="relative border-l-2 border-white/10 ml-4 sm:ml-6 space-y-12 py-4"
          >
            {/* Education list of cards */}
            {educations.map((edu) => (
              <div
                key={edu.id}
                className="group relative pl-8 sm:pl-10"
              >
                {/* Icon */}
                <div className="absolute -left-[24px] top-0 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white ring-8 ring-bg-obsidian transition-transform group-hover:scale-110 duration-300">
                  <GraduationCap className="h-5 w-5" />
                </div>

                {/* Date Badge */}
                <div className="mb-3">
                  <span className="inline-block rounded-full bg-surface-slate px-4 py-1 text-xs font-bold text-text-platinum uppercase tracking-wider border border-white/10">
                    {edu.duration}
                  </span>
                </div>

                {/* Course & Institution */}
                <h3 className="font-display text-base sm:text-lg font-bold uppercase tracking-wide text-text-platinum mb-2 transition-colors">
                  {edu.course} <span className="text-text-pewter/50 font-normal mx-2">—</span> <span className="text-text-pewter">{edu.institution}</span>
                </h3>

                {/* Course Description */}
                <p className="text-sm text-text-pewter font-light leading-relaxed">
                  {edu.description}
                </p>
              </div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}

