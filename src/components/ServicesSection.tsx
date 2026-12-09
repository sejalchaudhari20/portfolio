/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Code, LayoutGrid, Smartphone, FileCode, Wrench, Users, Sparkles } from 'lucide-react';
import TypingText from './TypingText';

export default function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const services = [
    {
      num: '01',
      title: 'Frontend Development',
      description: 'Build modern, scalable and responsive web interfaces using HTML5, CSS3/SCSS, JavaScript, Bootstrap and Angular.',
      icon: Code
    },
    {
      num: '02',
      title: 'UI/UX Implementation',
      description: 'Transform Figma, Adobe XD and Photoshop designs into pixel-perfect, responsive websites and web applications.',
      icon: LayoutGrid
    },
    {
      num: '03',
      title: 'Responsive Web Design',
      description: 'Create clean, mobile-friendly experiences that work consistently across desktop, tablet and mobile devices.',
      icon: Smartphone
    },
    {
      num: '04',
      title: 'WordPress Development',
      description: 'Develop, customize and maintain WordPress websites and custom themes.',
      icon: FileCode
    },
    {
      num: '05',
      title: 'Website Revamp & Optimization',
      description: 'Modernize existing websites with improved UI, responsive layouts, bug fixing and cleaner frontend implementation.',
      icon: Wrench
    },
    {
      num: '06',
      title: 'Frontend Team Leadership',
      description: 'Lead frontend teams through task planning, code reviews, development standards, mentoring and project delivery.',
      icon: Users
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
    <section id="services-section" className="py-24 bg-surface-slate border-b border-border-chrome relative overflow-hidden">
      {/* Background ambient light removed */}

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="flex items-center space-x-2 text-primary font-bold text-sm tracking-widest uppercase mb-4">
            <span className="w-8 h-[1px] bg-primary/40"></span>
            <Sparkles className="w-4 h-4" />
            <span>What I Do</span>
            <span className="w-8 h-[1px] bg-primary/40"></span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-text-platinum mb-4">
            <TypingText text="My Services" />
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-6"></div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-text-pewter font-light text-lg max-w-2xl text-center"
          >
            I translate complex product blueprints into breathtaking, fluid, and lightning-fast <span className="text-primary font-medium">digital realities</span>.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-6 md:grid-cols-2"
        >
          {services.map((service, idx) => {
            const isHovered = hoveredIndex === idx;
            const IconComponent = service.icon;

            return (
              <motion.div
                variants={itemVariants}
                key={service.num}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                whileHover={{ y: -8 }}
                className="group relative rounded-3xl border-2 border-border-chrome bg-surface-slate/50 p-8 sm:p-10 hover:border-primary/50 transition-colors duration-500 overflow-hidden cursor-pointer backdrop-blur-sm"
              >
                {/* Modern gradient blob removed for cleaner look */}
                
                {/* Number watermark */}
                <div className="absolute right-6 top-6 text-7xl font-extrabold text-white/[0.02] transition-colors duration-500 font-display pointer-events-none select-none">
                  {service.num}
                </div>

                {/* Icon */}
                <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-500  ">
                  <IconComponent className="h-8 w-8" />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="mb-4 font-display text-2xl font-bold text-text-platinum transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-text-pewter font-light leading-relaxed">
                    {service.description}
                  </p>
                </div>
                
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

