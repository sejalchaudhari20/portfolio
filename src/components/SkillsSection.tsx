/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Code, Layers, Bot, PenTool, Users, Sparkles } from 'lucide-react';
import TypingText from './TypingText';

export default function SkillsSection() {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: Code,
      theme: 'purple',
      skills: ['HTML5', 'CSS3', 'SCSS', 'JavaScript (ES6+)', 'Bootstrap', 'Angular', 'jQuery', 'Responsive Web Design']
    },
    {
      title: 'Frameworks & CMS',
      icon: Layers,
      theme: 'orange',
      skills: ['Angular', 'DNN', 'WordPress', 'Wix']
    },
    {
      title: 'AI & Development Tools',
      icon: Bot,
      theme: 'blue',
      skills: ['Generative AI', 'AI-Assisted Development', 'ChatGPT', 'GitHub Copilot', 'Cursor AI', 'Claude', 'Prompt Engineering']
    },
    {
      title: 'UI/UX',
      icon: PenTool,
      theme: 'green',
      skills: ['Figma', 'Adobe XD', 'Photoshop', 'Pixel-Perfect UI Implementation', 'Responsive Design']
    },
    {
      title: 'Leadership',
      icon: Users,
      theme: 'indigo',
      skills: ['Team Leadership', 'Code Review', 'Problem Solving', 'Communication'],
      fullWidth: true
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.5 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="skills-section" className="py-20 bg-bg-obsidian border-b border-border-chrome/60 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-10 right-10 grid grid-cols-4 gap-2 opacity-20">
        {[...Array(16)].map((_, i) => <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary" />)}
      </div>
      <div className="absolute bottom-10 left-10 grid grid-cols-4 gap-2 opacity-20">
        {[...Array(16)].map((_, i) => <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary" />)}
      </div>

      <div className="mx-auto max-w-6xl px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="flex items-center space-x-2 text-primary font-bold text-sm tracking-widest uppercase mb-4">
            <span className="w-8 h-[1px] bg-primary/40"></span>
            <Sparkles className="w-4 h-4" />
            <span>My Expertise</span>
            <span className="w-8 h-[1px] bg-primary/40"></span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-text-platinum mb-4">
            <TypingText text="Skills" />
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-6"></div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-text-pewter font-light text-lg max-w-2xl text-center"
          >
            A blend of technical expertise, creativity, and leadership that helps me <span className="text-primary font-medium">build impactful digital experiences</span>.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div 
                key={index} 
                variants={itemVariants}
                className={`bg-surface-slate rounded-2xl p-6 sm:p-8 border border-border-chrome hover:border-primary/30 transition-colors duration-300 flex flex-col sm:flex-row gap-6 ${category.fullWidth ? 'md:col-span-2' : ''}`}
              >
                {/* Icon */}
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center bg-primary/10 text-primary ">
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-text-platinum mb-3">
                    {category.title}
                  </h3>
                  {/* Custom Divider */}
                  <div className="h-[2px] w-full rounded-full bg-border-chrome mb-5 flex">
                    <div className="h-full w-12 rounded-full bg-primary"></div>
                  </div>
                  
                  {/* Chips */}
                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map(skill => (
                      <span key={skill} className="px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-border-chrome bg-bg-obsidian text-text-pewter hover:text-primary hover:border-primary/30 transition-colors">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
