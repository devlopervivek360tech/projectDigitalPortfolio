import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ChevronUp } from 'lucide-react';
import { cn } from '../utils';

const navLinks = [
  { name: 'Introduction', href: '#intro' },
  { name: 'Problem Statement', href: '#problem' },
  { name: 'Research Objectives', href: '#objectives' },
  { name: 'Methodology', href: '#methodology' },
  { name: 'Presentation', href: '#presentation' },
  { name: 'Technical Outcomes', href: '#outcomes' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Future Scope', href: '#future' },
  { name: 'Research Team', href: '#team' },
];

const desktopLinks = [
  { name: 'Overview', href: '#intro' },
  { name: 'Research', href: '#problem' },
  { name: 'Outcomes', href: '#outcomes' },
  { name: 'Awards', href: '#achievements' },
  { name: 'Team', href: '#team' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-500",
      scrolled ? "glass py-3 shadow-lg" : "bg-transparent py-6"
    )}>
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 origin-left"
        style={{ scaleX }}
      />
      
      <div className="container-custom flex items-center justify-between">
        <a href="#" className="flex items-center space-x-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-600 to-secondary-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary-500/20">
            K
          </div>
          <span className="font-display font-bold text-xl tracking-tight hidden sm:block lg:hidden xl:block">
            Krushnakant.<span className="text-primary-600">Raut</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-6 xl:space-x-10 ml-8">
          {desktopLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-xs xl:text-sm font-semibold text-slate-500 hover:text-primary-600 transition-colors uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="/Krushna_Rectenna_final.pdf" 
            download="Krushna_Rectenna_final.pdf"
            className="btn-primary py-2 px-5 xl:px-8 text-xs xl:text-sm whitespace-nowrap"
          >
            Download Report
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-slate-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} /> }
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden absolute top-full left-0 w-full glass shadow-xl py-6 px-4 flex flex-col space-y-4"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-lg font-medium text-slate-700"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="/Krushna_Rectenna_final.pdf" 
            download="Krushna_Rectenna_final.pdf"
            className="btn-primary w-full text-center"
            onClick={() => setIsOpen(false)}
          >
            Download Report
          </a>
        </motion.div>
      )}
    </nav>
  );
};

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full glass shadow-xl flex items-center justify-center text-primary-600 hover:text-white hover:bg-primary-600 transition-all duration-300"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <ChevronUp size={24} />
    </motion.button>
  );
};
