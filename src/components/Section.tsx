import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils';

interface SectionProps {
  id: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}

export const Section: React.FC<SectionProps> = ({ id, title, subtitle, children, className, dark }) => {
  return (
    <section 
      id={id} 
      className={cn(
        "section-padding overflow-hidden", 
        dark ? "bg-slate-900 text-white" : "bg-white text-slate-900",
        className
      )}
    >
      <div className="container-custom">
        {(title || subtitle) && (
          <div className="max-w-3xl mb-16 lg:mb-24">
            {subtitle && (
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-block text-primary-600 font-semibold tracking-wider uppercase text-sm mb-4"
              >
                {subtitle}
              </motion.span>
            )}
            {title && (
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl lg:text-5xl font-bold leading-tight"
              >
                {title}
              </motion.h2>
            )}
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              className="h-1.5 bg-gradient-to-r from-primary-500 to-secondary-500 mt-6 rounded-full"
            />
          </div>
        )}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
};
