import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const { hero } = portfolioData;

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Decorative background Elements */}
      <div className="absolute inset-0 premium-gradient-bg -z-10" />
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-20 -left-20 w-80 h-80 bg-primary-400 blur-[120px] rounded-full" 
      />
      <motion.div 
        animate={{ 
          scale: [1.2, 1, 1.2],
          rotate: [0, -90, 0],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-20 -right-20 w-80 h-80 bg-secondary-400 blur-[120px] rounded-full" 
      />

      <div className="container-custom grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary-50 text-primary-700 text-sm font-semibold mb-8 border border-primary-100"
          >
            <Sparkles size={16} />
            <span>Electronics & Telecommunication Engineering 2026</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            {hero.title}
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-2xl lg:text-3xl font-display font-semibold text-primary-600 mb-6"
          >
            By Krushnakant Raut
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="text-lg font-medium text-slate-500 mb-8"
          >
            Gokhale Education Society's R. H. Sapat College of Engineering, Nashik
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl lg:text-2xl text-slate-600 mb-10 leading-relaxed font-light"
          >
            {hero.introduction}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <a 
              href={hero.ctas[0].link} 
              download="Krushna_Rectenna_final.pdf"
              className="btn-primary group flex items-center space-x-2 w-full sm:w-auto justify-center"
            >
              <span>{hero.ctas[0].text}</span>
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href={hero.ctas[1].link} className="btn-secondary w-full sm:w-auto text-center">
              {hero.ctas[1].text}
            </a>
          </motion.div>
        </div>

        {/* Hero Image Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="hidden lg:block relative h-[500px]"
        >
          <div className="relative w-full h-full">
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 glass rounded-3xl overflow-hidden shadow-2xl border-white/40"
            >
              <img 
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2340&auto=format&fit=crop" 
                alt="Antenna Technology" 
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
            </motion.div>
            
            {/* Decorative Floating Elements */}
            <motion.div 
              animate={{ y: [0, 30, 0], x: [0, -10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute -top-10 -left-10 p-6 glass rounded-2xl shadow-xl border-white/50"
            >
              <div className="flex items-center space-x-3">
                 <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold">
                    📡
                 </div>
                 <div>
                    <p className="text-xs font-bold text-slate-800">Signal Gain</p>
                    <p className="text-[10px] text-slate-500">Optimized Array</p>
                 </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

    </section>
  );
};
