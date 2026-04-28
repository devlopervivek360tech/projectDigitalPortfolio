import React from 'react';
import { motion } from 'framer-motion';
import { 
  Target, BarChart3, Layers, CheckCircle2, Play, 
  FileText, Mail, Zap, Shield, Globe, 
  ExternalLink
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaExternalLinkAlt } from 'react-icons/fa';

import { Section } from '../components/Section';
import { portfolioData } from '../data/portfolioData';
import { cn } from '../utils';

// Icons mapping for objectives
const iconMap: Record<string, any> = {
  Target,
  BarChart: BarChart3,
  Layers
};

export const Introduction: React.FC = () => (
  <Section id="intro" title={portfolioData.introduction.title} subtitle="Introduction">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
        <p>{portfolioData.introduction.content}</p>
        <p className="font-medium text-slate-800">{portfolioData.introduction.background}</p>
      </div>
      <div className="relative group">
        <img 
          src="https://images.unsplash.com/photo-1614064548237-096f735f344f?q=80&w=2340&auto=format&fit=crop" 
          alt="Communication Network" 
          className="rounded-3xl shadow-2xl transition-transform duration-700 group-hover:scale-105" 
        />
        <div className="absolute -bottom-6 -left-6 p-8 glass rounded-2xl shadow-xl hidden sm:block">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white">
              <Zap size={24} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">High Bandwidth</p>
              <p className="text-xs text-slate-500">6G Ready</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Section>
);

export const ProblemStatement: React.FC = () => (
  <Section id="problem" title={portfolioData.problemStatement.title} subtitle="Challenges" className="bg-slate-50">
    <div className="premium-card bg-slate-900 text-white border-none p-12">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h3 className="text-3xl font-bold mb-6 text-primary-400">The Problem</h3>
          <p className="text-xl text-slate-300 leading-relaxed mb-8">
            {portfolioData.problemStatement.problem}
          </p>
          <div className="flex items-start space-x-4 p-4 rounded-2xl bg-slate-800/50 border border-slate-700">
            <div className="text-secondary-400 mt-1"><Shield size={24} /></div>
            <p className="text-slate-400 italic">"{portfolioData.problemStatement.significance}"</p>
          </div>
        </div>
        <div className="relative h-64 lg:h-auto">
          {/* Animated Graph Illustration or SVG */}
          <div className="absolute inset-0 flex items-end space-x-4 px-4 overflow-hidden">
            {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.1 }}
                className="flex-1 bg-gradient-to-t from-primary-600 to-primary-400/20 rounded-t-lg"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  </Section>
);

export const Objectives: React.FC = () => (
  <Section id="objectives" title="Project Objectives" subtitle="Goals">
    <div className="grid md:grid-cols-3 gap-8">
      {portfolioData.objectives.map((obj, i) => {
        const Icon = iconMap[obj.icon] || Target;
        return (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="premium-card group"
          >
            <div className="w-16 h-16 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-500 shadow-sm">
              <Icon size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">{obj.title}</h3>
            <p className="text-slate-600 leading-relaxed">{obj.description}</p>
          </motion.div>
        );
      })}
    </div>
  </Section>
);

export const Methodology: React.FC = () => (
  <Section id="methodology" title="Strategic Approach" subtitle="Methodology" className="bg-slate-50">
    <div className="relative">
      {/* Connector Line */}
      <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-1 bg-slate-200 -translate-x-1/2 hidden lg:block" />
      
      <div className="space-y-12 relative">
        {portfolioData.methodology.steps.map((step, i) => (
          <div key={i} className={cn(
            "flex flex-col lg:flex-row items-center",
            i % 2 === 0 ? "lg:flex-row-reverse" : ""
          )}>
            <div className="flex-1 lg:px-12 w-full">
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="premium-card bg-white"
              >
                <span className="text-primary-600 font-bold mb-2 block">{step.date}</span>
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-slate-600">{step.description}</p>
              </motion.div>
            </div>
            
            <div className="relative z-10 my-8 lg:my-0">
               <div className="w-16 h-16 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-xl shadow-xl shadow-primary-500/30 ring-4 ring-white">
                 {i + 1}
               </div>
            </div>
            
            <div className="flex-1 lg:px-12 hidden lg:block" />
          </div>
        ))}
      </div>
    </div>
  </Section>
);

export const ProjectPresentation: React.FC = () => (
  <Section id="presentation" title="Project Presentation" subtitle="Showcase">
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Main Preview Cards */}
      <div className="lg:col-span-2 space-y-8">
        <div className="premium-card overflow-hidden p-0 aspect-video relative group">
          <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2340&auto=format&fit=crop" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
             <button className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 hover:scale-110 transition-transform">
               <Play size={40} fill="currentColor" />
             </button>
          </div>
          <div className="absolute top-6 right-6">
             <span className="glass px-4 py-2 rounded-full text-xs font-bold text-white">Project Demo Video</span>
          </div>
        </div>
      </div>
      
      <div className="space-y-8">
        <div className="premium-card bg-gradient-to-br from-primary-600 to-secondary-600 text-white h-auto sm:h-full flex flex-col justify-center items-center text-center p-12">
          <FileText size={48} className="mb-6 opacity-80" />
          <h3 className="text-2xl font-bold mb-4">Presentation Deck</h3>
          <p className="text-white/80 mb-8 max-w-xs">Download or view the complete slide deck for detailed project insights.</p>
          <a href="#" className="glass px-8 py-3 rounded-full font-bold hover:bg-white hover:text-primary-600 transition-all flex items-center space-x-2">
            <span>View PPT</span>
            <FaExternalLinkAlt size={16} />
          </a>
        </div>
      </div>
    </div>
    
    <div className="grid md:grid-cols-3 gap-8 mt-12">
       {portfolioData.presentation.screenshots.map((ss, i) => (
         <div key={i} className="premium-card overflow-hidden p-0 group">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={ss.url} alt={ss.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="p-4 border-t border-slate-50">
               <span className="font-semibold text-slate-800">{ss.title}</span>
            </div>
         </div>
       ))}
    </div>
  </Section>
);

export const Outcomes: React.FC = () => (
  <Section id="outcomes" title="Technical Outcomes" subtitle="Metrics" className="bg-slate-900 text-white">
    <div className="grid md:grid-cols-3 gap-12">
      {portfolioData.outcomes.map((item, i) => (
        <motion.div
           key={i}
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ delay: i * 0.2 }}
           className="text-center"
        >
          <div className="text-6xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-400 mb-4 opacity-80">
            {item.metric}
          </div>
          <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
          <p className="text-slate-400 leading-relaxed">{item.description}</p>
        </motion.div>
      ))}
    </div>
  </Section>
);

export const Achievements: React.FC = () => (
  <Section id="achievements" title="Recognition & Awards" subtitle="Achievements">
    <div className="max-w-4xl mx-auto">
       {portfolioData.achievements.map((ach, i) => (
         <div key={i} className="premium-card flex flex-col md:flex-row items-center gap-12 border-none bg-slate-50">
            <div className="flex-1 space-y-6">
              <div className="inline-block px-4 py-1 rounded-full bg-primary-100 text-primary-700 text-xs font-bold uppercase tracking-wider">
                {ach.org}
              </div>
              <h3 className="text-3xl font-bold mb-4">{ach.title}</h3>
              <p className="text-slate-600 text-lg leading-relaxed">{ach.description}</p>
              <div className="text-slate-400 font-medium">{ach.date}</div>
            </div>
            <div className="w-full md:w-80 aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative group">
               <img 
                 src="https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?q=80&w=2340&auto=format&fit=crop" 
                 alt="Certificate" 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
               />
               <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="glass px-6 py-2 rounded-full text-white font-bold">In-App View</span>
               </div>
            </div>
         </div>
       ))}
    </div>
  </Section>
);

export const FutureScope: React.FC = () => (
  <Section id="future" title="Scaling the Innovation" subtitle="Future Scope">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
       <div className="space-y-8">
          {portfolioData.futureScope.points.map((point, i) => (
            <div key={i} className="flex items-start space-x-4">
               <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center font-bold">
                 {i+1}
               </div>
               <div>
                  <h4 className="text-xl font-bold mb-2">{point.title}</h4>
                  <p className="text-slate-600">{point.description}</p>
               </div>
            </div>
          ))}
       </div>
       <div className="premium-card bg-slate-50 border-none relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-6">Strategic Expansion</h3>
            <div className="space-y-4">
               {[1, 2, 3].map(i => (
                 <div key={i} className="h-4 bg-slate-200 rounded-full w-full" />
               ))}
               <div className="h-4 bg-primary-200 rounded-full w-2/3" />
            </div>
          </div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary-100/50 rounded-full blur-3xl" />
       </div>
    </div>
  </Section>
);

export const Team: React.FC = () => (
  <Section id="team" title="Expert Perspective" subtitle="Our Team">
    <div className="flex flex-wrap justify-center gap-8">
      {portfolioData.team.map((member, i) => (
        <div key={i} className="premium-card group hover:border-primary-200 max-w-sm w-full">
           <div className="mb-6 relative w-24 h-24">
              <img src={member.image} alt={member.name} className="w-full h-full rounded-2xl object-cover" />
              <div className="absolute -inset-2 bg-primary-600/10 rounded-3xl -z-10 group-hover:rotate-6 transition-transform" />
           </div>
           <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
           <p className="text-primary-600 font-medium mb-4">{member.role}</p>
           <p className="text-slate-600 text-sm">{member.contribution}</p>
        </div>
      ))}
    </div>
  </Section>
);

export const SEOSuccess: React.FC = () => (
  <Section id="seo" title="Discoverability Excellence" subtitle="SEO Implementation" className="bg-slate-50">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
       <div>
          <div className="flex flex-wrap gap-2 mb-8">
             {portfolioData.seoShowcase.keywords.map(kw => (
               <span key={kw} className="px-3 py-1 bg-white border border-slate-200 rounded-full text-sm font-medium text-slate-500">
                 #{kw}
               </span>
             ))}
          </div>
          <div className="space-y-4">
             {portfolioData.seoShowcase.features.map((f, i) => (
               <div key={i} className="flex items-center space-x-3">
                  <CheckCircle2 className="text-green-500" size={20} />
                  <span className="text-slate-700">{f}</span>
               </div>
             ))}
          </div>
       </div>
       <div className="premium-card glass border-white/50 p-8 shadow-2xl">
          <div className="flex items-center space-x-3 mb-6 bg-slate-200/50 p-3 rounded-lg">
             <div className="w-3 h-3 rounded-full bg-red-400" />
             <div className="w-3 h-3 rounded-full bg-yellow-400" />
             <div className="w-3 h-3 rounded-full bg-green-400" />
             <div className="flex-1 bg-white rounded h-6 px-2 text-[10px] flex items-center text-slate-400 uppercase tracking-widest">
                Search Performance Dashboard
             </div>
          </div>
          <div className="space-y-4">
             <div className="flex justify-between items-end">
                <div className="space-y-2 flex-1 mr-4">
                   <div className="h-2 bg-primary-600 rounded-full w-full" />
                   <div className="h-2 bg-primary-300 rounded-full w-3/4" />
                </div>
                <div className="text-2xl font-bold text-primary-600">98%</div>
             </div>
             <div className="flex justify-between items-end">
                <div className="space-y-2 flex-1 mr-4">
                   <div className="h-2 bg-secondary-600 rounded-full w-full" />
                   <div className="h-2 bg-secondary-300 rounded-full w-1/2" />
                </div>
                <div className="text-2xl font-bold text-secondary-600">Mobile</div>
             </div>
          </div>
       </div>
    </div>
  </Section>
);

export const References: React.FC = () => (
  <Section id="references" title="Academic Foundations" subtitle="References">
     <div className="space-y-6">
        {portfolioData.references.map((ref, i) => (
          <div key={i} className="p-6 rounded-2xl bg-white border border-slate-100 hover:border-primary-200 transition-colors flex justify-between items-center group">
             <div>
                <h4 className="text-xl font-bold mb-1">{ref.title}</h4>
                <p className="text-slate-500 text-sm">{ref.author} • {ref.year}</p>
             </div>
             <a href={ref.link} className="w-12 h-12 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                <ExternalLink size={20} />
             </a>
          </div>
        ))}
     </div>
  </Section>
);

export const Contact: React.FC = () => (
  <Section id="contact" title="Get in Touch" subtitle="Conclusion" className="bg-gradient-to-br from-primary-900 to-slate-900 text-white rounded-[4rem] mx-4 my-20">
    <div className="text-center py-12">
       <h3 className="text-3xl lg:text-5xl font-bold mb-8">Ready for Academic Review</h3>
       <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-12">
          This digital portfolio represents a months-long journey of research, innovation, and strategic implementation.
       </p>
       <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <a href={portfolioData.contact.demo} className="btn-primary flex items-center space-x-2">
             <Globe size={20} />
             <span>View Live Demo</span>
          </a>
          <a href={portfolioData.contact.github} className="btn-secondary text-white border-slate-700 hover:bg-slate-800 flex items-center space-x-2">
             <FaGithub size={20} />
             <span>Source Code</span>
          </a>
       </div>
       
       <div className="mt-20 pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <p className="text-slate-500">© 2026 Digital Business Management Project. All Rights Reserved.</p>
          <div className="flex space-x-6 text-slate-400">
             <span className="flex items-center space-x-2">
                <Mail size={16} />
                <span>{portfolioData.contact.email}</span>
             </span>
          </div>
       </div>
    </div>
  </Section>
);
