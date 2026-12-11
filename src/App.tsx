/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import ProjectsGrid from './components/ProjectsGrid';
import ExperienceTimeline from './components/ExperienceTimeline';
import SkillsSection from './components/SkillsSection';
import CaseStudiesSection from './components/CaseStudiesSection';
import ContactForm from './components/ContactForm';
import AiAssistant from './components/AiAssistant';
import { motion } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    return 'dark'; // Dark mode is default
  });

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen bg-bg-obsidian text-text-platinum selection:bg-primary selection:text-white font-sans antialiased">
      
      {/* 1. Global Sticky Navigation Header */}
      <Header theme={theme} toggleTheme={toggleTheme} />

      {/* 2. Primary Page Content Flow */}
      <main className="relative">
        
        {/* Hero Showcase Block */}
        <Hero 
          onStartChat={() => {}} 
          onExploreProjects={() => document.getElementById('works-section')?.scrollIntoView({ behavior: 'smooth' })} 
        />

        {/* Stats Row Block exactly matching the screenshot style - Hidden for now
        <FadeIn delay={0.2}>
        <section className="bg-bg-obsidian py-12 border-b border-border-chrome/60 relative z-10">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-border-chrome/60 text-center">
              
              <div className="flex flex-col items-center justify-center p-4">
                <span className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-platinum tracking-tight">
                  07+
                </span>
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-text-pewter/60 mt-2 text-center max-w-[140px] leading-relaxed">
                  Years of Experience
                </span>
              </div>

              <div className="flex flex-col items-center justify-center p-4 pt-8 md:pt-4">
                <span className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-platinum tracking-tight">
                  20+
                </span>
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-text-pewter/60 mt-2 text-center max-w-[140px] leading-relaxed">
                  Projects Completed
                </span>
              </div>

              <div className="flex flex-col items-center justify-center p-4 pt-8 md:pt-4">
                <span className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-platinum tracking-tight">
                  100%
                </span>
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-text-pewter/60 mt-2 text-center max-w-[140px] leading-relaxed">
                  Client Satisfaction
                </span>
              </div>

              <div className="flex flex-col items-center justify-center p-4 pt-8 md:pt-4">
                <span className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-platinum tracking-tight">
                  75+
                </span>
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-text-pewter/60 mt-2 text-center max-w-[140px] leading-relaxed">
                  Enterprise Audits
                </span>
              </div>

            </div>
          </div>
        </section>
        </FadeIn>
        */}

        {/* Quality Services List Block */}
        <FadeIn>
          <ServicesSection />
        </FadeIn>

        {/* Works Mockups Grid Block */}
        <FadeIn>
          <ProjectsGrid />
        </FadeIn>

        {/* Dual Resume Timeline Block */}
        <FadeIn>
          <ExperienceTimeline />
        </FadeIn>

        {/* Curated Skills Bento Dials Block */}
        <FadeIn>
          <SkillsSection />
        </FadeIn>

        {/* Enterprise Case Studies Block */}
        <FadeIn><CaseStudiesSection /></FadeIn>

        {/* Let's work together Inquiry Block */}
        <FadeIn>
          <ContactForm />
        </FadeIn>

      </main>

      {/* 3. Floating AI Interactive Chatbot widget */}
      {/* <AiAssistant /> */}

      {/* 4. Cohesive Elegant Footer brand panel */}
      <footer className="border-t border-border-chrome/80 bg-surface-slate py-12">
        <div className="mx-auto max-w-7xl px-6 flex flex-col items-center justify-center space-y-6 text-center">
          
          {/* Circular logo mark */}
          <div 
            onClick={handleScrollToTop}
            className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-bg-obsidian font-display text-base font-extrabold text-text-platinum  hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            S
          </div>

          {/* Centered navigation quick links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-text-pewter tracking-wide">
            <button onClick={() => document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors cursor-pointer">Services</button>
            <button onClick={() => document.getElementById('works-section')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors cursor-pointer">Works</button>
            <button onClick={() => document.getElementById('resume-section')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors cursor-pointer">Resume</button>
            <button onClick={() => document.getElementById('skills-section')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors cursor-pointer">Skills</button>
            <button onClick={() => document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors cursor-pointer">Contact</button>
          </div>

          {/* Copyright description */}
          <p className="font-mono text-[10px] uppercase tracking-widest text-text-pewter/40 pt-4 leading-relaxed">
            &copy; {new Date().getFullYear()} Sejal Chaudhari. All rights reserved.
          </p>

        </div>
      </footer>

      {/* Vercel Web Analytics */}
      <Analytics />

    </div>
  );
}
