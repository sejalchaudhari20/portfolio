/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, X, ArrowUpRight, Calendar, User, Code, FileText, ShieldAlert, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

// Mockup Images matching the existing ones
import proj1Img from '../assets/images/portfolio_analytics_1784624914434.jpg';
import proj2Img from '../assets/images/medical_portal_1784624929698.jpg';
import proj3Img from '../assets/images/global_cms_1784624944041.jpg';

interface CaseStudy {
  id: string;
  title: string;
  category: string;
  brief: string;
  image: string;
  duration: string;
  markdown: string;
}

export default function CaseStudiesSection() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const caseStudies: CaseStudy[] = [
    {
      id: 'cs2',
      title: 'Enterprise Project Management Platform',
      category: 'Collaboration & Workflows',
      brief: 'An enterprise web application used by organizations to manage projects, tasks, teams, communication, and workflows. Built with Angular, SCSS, .NET, and Kendo UI.',
      image: proj2Img,
      duration: '12 Months',
      markdown: `
## Overview
An enterprise web application designed to help teams manage projects, tasks, collaboration, and workflows in a centralized platform. The system supports multiple users with role-based access, task tracking, communication, and reporting features.

## My Role
Senior Frontend Developer

Worked closely with UI/UX designers, backend developers, QA engineers, and product owners to deliver scalable, responsive, and user-friendly features.

## Technologies
- Angular
- TypeScript
- SCSS
- .NET Web API
- Kendo UI
- REST APIs
- Git

## Responsibilities
- Developed reusable Angular components to improve consistency and maintainability.
- Built responsive interfaces that worked across desktop and mobile devices.
- Integrated frontend components with REST APIs.
- Implemented reusable layouts and shared UI components across multiple modules.
- Enhanced application performance by optimizing rendering and reducing duplicate code.
- Collaborated with QA to resolve UI and functional issues before release.
- Participated in staging and production deployments.

## Key Features I Worked On
**Task Management**
Designed and enhanced task management screens with filtering, sorting, and detailed task views.

**Kanban Board**
Implemented improvements to the Kanban board, including:
- Dynamic filtering
- Improved user interactions
- Responsive layouts
- Enhanced usability

**Team Collaboration**
Contributed to collaboration features by improving interface consistency and user workflows.

**Responsive UI**
Created layouts that adapted smoothly across different screen sizes.

**Component Reusability**
Refactored common UI elements into reusable Angular components, reducing maintenance effort.

## Challenges
Managing a large codebase while maintaining UI consistency across multiple modules required careful planning and reusable component architecture.

## Solution
Focused on creating reusable components, centralized styling, and consistent design patterns while collaborating closely with backend and QA teams.

## Outcome
- Improved UI consistency
- Faster feature implementation
- Reduced duplicate code
- Better maintainability
- Enhanced user experience

## Confidentiality Notice
*Note: Due to Non-Disclosure Agreements (NDA), specific client names, proprietary business logic, sensitive metrics, and exact architectural schematics have been omitted. This case study focuses exclusively on my technical contributions and engineering methodologies.*
`
    },
    {
      id: 'cs3',
      title: 'Enterprise Collaboration & Chat Module',
      category: 'Collaboration & Workflows',
      brief: 'Developed and enhanced collaboration features enabling users to communicate efficiently within the application.',
      image: proj3Img,
      duration: '6 Months',
      markdown: `
## Overview
Developed and enhanced collaboration features that enabled users to communicate efficiently within the application while maintaining a modern and intuitive interface.

## Technologies
- Angular
- TypeScript
- Kendo UI
- SCSS
- REST APIs

## My Responsibilities
- Enhanced the chat interface and user interactions.
- Improved message composition experience.
- Integrated rich text editing capabilities.
- Implemented responsive layouts.
- Fixed browser compatibility issues.
- Worked with backend APIs to display conversations.

## Key Contributions
**Chat Experience**
Improved the overall messaging interface with better usability and cleaner layouts.

**Rich Text Editing**
Enhanced the editor used for composing messages and improved formatting behavior.

**Cross Browser Support**
Resolved browser-specific UI issues to provide a consistent experience across modern browsers.

**UI Improvements**
Improved spacing, typography, responsiveness, and accessibility throughout the module.

## Outcome
- Better collaboration experience
- Cleaner interface
- Improved usability
- Reduced UI defects
`
    },
    /* {
      id: 'cs4',
      title: 'Sports Organization Website Modernization',
      category: 'Web Portals & Media',
      brief: 'Worked on modernizing a large sports organization\'s website by implementing a new responsive theme and improving UI consistency.',
      image: proj3Img,
      duration: '6 Months',
      markdown: `
## Overview
Worked on modernizing a large sports organization's website by implementing a new responsive theme, improving UI consistency, fixing browser compatibility issues, and supporting production releases.

## Technologies
- DNN
- HTML
- SCSS
- JavaScript
- C#
- SQL Server

## Responsibilities
- Implemented a new responsive website theme.
- Built reusable frontend components.
- Updated homepage and inner page layouts.
- Improved typography and spacing.
- Fixed Safari-specific rendering issues.
- Enhanced sticky navigation.
- Supported staging and production deployments.
- Collaborated with QA to validate functionality before release.

## Key Features
**Responsive Theme**
Developed a modern responsive theme that worked across desktop, tablet, and mobile devices.

**Homepage Enhancements**
Implemented updated banner sections, content blocks, and navigation improvements.

**Browser Compatibility**
Resolved cross-browser styling issues, particularly in Safari, to ensure a consistent experience.

**Performance Improvements**
Optimized styles and frontend assets to improve loading performance and maintainability.

## Outcome
- Successful production deployment
- Improved user experience
- Better browser compatibility
- Consistent responsive design
- Reduced UI issues after QA validation
`
    } */
  ];

  const openStudy = (study: CaseStudy) => {
    setSelectedStudy(study);
    document.body.style.overflow = 'hidden';
  };

  const closeStudy = () => {
    setSelectedStudy(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="case-studies-section" className="py-20 bg-surface-slate border-b border-border-chrome/60 relative">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="flex items-center space-x-2 text-primary font-bold text-sm tracking-widest uppercase mb-4">
            <span className="w-8 h-[1px] bg-primary/40"></span>
            <Sparkles className="w-4 h-4" />
            <span>Deep Dive</span>
            <span className="w-8 h-[1px] bg-primary/40"></span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-text-platinum mb-4">
            Case Studies
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-6"></div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-text-pewter font-light text-lg max-w-2xl text-center"
          >
            A comprehensive exploration of <span className="text-primary font-medium">technical leadership</span>, architectural decisions, and performance optimizations delivered on real-world enterprise platforms.
          </motion.p>
        </div>

        {/* Case Studies Grid Layout */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.5 + index * 0.1 }}
              className="group relative rounded-3xl border border-border-chrome/80 bg-bg-obsidian p-6 hover:border-primary/50 hover:bg-surface-slate-light transition-colors duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Header details */}
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-primary/10 border border-primary/20 px-3 py-0.5 text-[9px] font-bold text-primary uppercase tracking-widest">
                    {study.category}
                  </span>
                  <span className="font-mono text-[10px] text-text-pewter/55 flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {study.duration}
                  </span>
                </div>

                {/* Case study overview */}
                <div className="space-y-2">
                  <h3 className="font-display text-base sm:text-lg font-bold text-text-platinum group-hover:text-primary transition-colors leading-snug">
                    {study.title}
                  </h3>
                  <p className="text-xs text-text-pewter leading-relaxed font-light line-clamp-3">
                    {study.brief}
                  </p>
                </div>
              </div>

              {/* Action read indicator */}
              <button
                onClick={() => openStudy(study)}
                className="pt-5 mt-5 border-t border-white/5 w-full flex items-center justify-between text-xs font-semibold text-text-pewter group-hover:text-primary transition-colors cursor-pointer text-left"
              >
                <span>Read Full Case Study</span>
                <div className="h-8 w-8 rounded-full border border-border-chrome/80 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all duration-300">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Global Confidentiality Notice */}
        <div className="mt-16 text-center text-xs text-text-pewter/60 max-w-3xl mx-auto leading-relaxed px-5 py-4 border border-border-chrome/30 rounded-xl bg-surface-slate/30">
          <strong className="text-primary/80 block mb-1">Confidentiality Notice:</strong>
          The professional projects presented here are summarized to respect client confidentiality agreements. The descriptions focus on my technical contributions, architecture decisions, and responsibilities without disclosing proprietary information, source code, or sensitive business data.
        </div>

      </div>

      {/* Cinematic Modal Window */}
      <AnimatePresence>
        {selectedStudy && (
          <div className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Backdrop filter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeStudy}
              className="fixed inset-0 bg-bg-obsidian/80 backdrop-blur-md"
            />

            {/* Modal Body Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: 'spring', stiffness: 260, damping: 25 }}
              className="relative w-full max-w-4xl max-h-[85vh] rounded-[32px] border-2 border-border-chrome bg-surface-slate overflow-hidden  flex flex-col z-10"
            >
              
              {/* Sticky modal header */}
              <div className="px-6 py-4.5 border-b border-border-chrome bg-surface-slate-light/90 backdrop-blur-md flex items-center justify-between shrink-0">
                <div className="flex items-center space-x-3">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-text-platinum tracking-wide">
                      {selectedStudy.title}
                    </h3>
                    <p className="font-mono text-[9px] uppercase tracking-wider text-text-pewter/60 mt-0.5 flex items-center gap-2">
                      <span>{selectedStudy.category}</span>
                      <span className="w-1 h-1 rounded-full bg-text-pewter/40"></span>
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {selectedStudy.duration}</span>
                    </p>
                  </div>
                </div>

                <button
                  onClick={closeStudy}
                  className="h-8 w-8 rounded-full bg-white/5 hover:bg-white/10 text-text-pewter hover:text-white flex items-center justify-center transition-colors cursor-pointer border border-border-chrome"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable markdown content */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-8 md:p-10 space-y-6 scrollbar-thin scroll-smooth bg-bg-obsidian/10">

                {/* Markdown body container */}
                <div className="markdown-body text-text-pewter/90 font-light leading-relaxed text-xs sm:text-sm space-y-6">
                  <ReactMarkdown
                    components={{
                      h1: ({ node, ...props }) => (
                        <h1
                          className="font-display text-lg sm:text-xl font-extrabold text-text-platinum mt-8 mb-4 border-l-4 border-primary pl-3 tracking-wide uppercase"
                          {...props}
                        />
                      ),
                      h2: ({ node, ...props }) => (
                        <h2
                          className="font-display text-base sm:text-lg font-bold text-text-platinum mt-6 mb-3 tracking-wide"
                          {...props}
                        />
                      ),
                      p: ({ node, ...props }) => <p className="mb-4 text-text-pewter leading-relaxed" {...props} />,
                      ul: ({ node, ...props }) => <ul className="list-disc list-inside space-y-2 mb-4 pl-2" {...props} />,
                      li: ({ node, ...props }) => (
                        <li className="marker:text-primary pl-1 text-text-pewter" {...props} />
                      ),
                      strong: ({ node, ...props }) => <strong className="font-semibold text-text-platinum" {...props} />,
                    }}
                  >
                    {selectedStudy.markdown}
                  </ReactMarkdown>
                </div>

              </div>

              {/* Sticky modal footer close button */}
              <div className="px-6 py-4 border-t border-border-chrome bg-surface-slate-light/95 flex justify-end shrink-0">
                <button
                  onClick={closeStudy}
                  className="rounded-full bg-gradient-to-r from-primary to-hover-gold text-white px-6 py-2.5 text-xs font-bold uppercase tracking-wider   hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                >
                  Close Case Study
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
