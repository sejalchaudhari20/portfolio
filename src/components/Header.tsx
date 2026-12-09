/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  activeTab?: string;
  setActiveTab?: (tab: string) => void;
  theme?: 'light' | 'dark';
  toggleTheme?: () => void;
}

export default function Header({ activeTab, setActiveTab, theme, toggleTheme }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'hero-section', label: 'Home' },
    { id: 'resume-section', label: 'About' },
    { id: 'services-section', label: 'Services' },
    { id: 'works-section', label: 'Works' },
    { id: 'skills-section', label: 'Skills' },
    { id: 'contact-section', label: 'Contact' },
  ];

  const handleScroll = (id: string) => {
    setIsMobileMenuOpen(false); // Close mobile menu when a link is clicked
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // updated offset for floating header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      if (setActiveTab) setActiveTab(id);
    }
  };

  // Assume 'hero-section' is active by default if none is set
  const currentTab = activeTab || 'hero-section';

  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-5xl px-4">
      <div className="bg-surface-slate rounded-full border border-border-chrome/50 px-4 py-2.5 flex items-center justify-between backdrop-blur-md relative z-50">
        
        {/* Left: Brand Identity */}
        <div 
          className="flex items-center space-x-3 cursor-pointer group" 
          onClick={() => {
            setIsMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-primary bg-transparent font-display text-sm font-bold text-text-platinum select-none group-hover:bg-primary/5 transition-colors">
            SC
          </div>
          <span className="font-display font-bold text-text-platinum text-lg tracking-tight group-hover:text-primary transition-colors hidden sm:block">
            Sejal Chaudhari
          </span>
        </div>

        {/* Center: Scroll Navigation links (Desktop) */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleScroll(item.id)}
                className={`text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer relative py-1.5 ${
                  isActive ? 'text-primary' : 'text-text-platinum hover:text-primary'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Let's Talk Button & Mobile Toggle */}
        <div className="flex items-center space-x-2 sm:space-x-3.5">
          <button
            onClick={() => handleScroll('contact-section')}
            className="rounded-full bg-gradient-to-r from-primary to-purple-500 text-white px-5 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-bold tracking-wide hover:scale-[1.03] active:scale-[0.97] transition-all cursor-pointer flex items-center gap-1.5"
          >
            <span className="hidden sm:inline">Let's Talk</span>
            <span className="sm:hidden">Contact</span>
            <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-0.5" />
          </button>
          
          <button 
            className="md:hidden flex items-center justify-center p-2 rounded-full bg-surface-slate border border-border-chrome text-text-platinum hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-4 right-4 mt-3 bg-surface-slate border border-border-chrome rounded-3xl p-5 shadow-2xl backdrop-blur-xl flex flex-col gap-2 z-40 md:hidden"
          >
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleScroll(item.id)}
                  className={`text-left text-base font-semibold tracking-wide transition-colors py-3 border-b border-border-chrome/30 last:border-0 ${
                    isActive ? 'text-primary' : 'text-text-platinum hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
