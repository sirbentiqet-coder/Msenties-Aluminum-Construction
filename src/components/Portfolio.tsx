import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SHOWCASE_PROJECTS } from '../mockData';
import { ShowcaseProject } from '../types';
import { Layers, MapPin, ZoomIn, ArrowRight, X, Compass, CheckCircle2, Sparkles } from 'lucide-react';

interface PortfolioProps {
  isDarkMode: boolean;
}

export default function Portfolio({ isDarkMode }: PortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ShowcaseProject | null>(null);

  const categories = ['All', 'Stack Doors', 'Window Systems', 'Shopfronts', 'Balustrades', 'Specialist Gates'] as const;

  const filteredProjects = SHOWCASE_PROJECTS.filter((p) => {
    if (selectedCategory === 'All') return true;
    if (selectedCategory === 'Stack Doors' && p.category === 'Stack Doors') return true;
    if (selectedCategory === 'Window Systems' && p.category === 'Window Systems') return true;
    if (selectedCategory === 'Shopfronts' && p.category === 'Shopfronts') return true;
    if (selectedCategory === 'Balustrades' && p.category === 'Balustrades') return true;
    if (selectedCategory === 'Specialist Gates' && p.category === 'Specialist Gates') return true;
    return false;
  });

  return (
    <section id="portfolio" className={`py-24 relative overflow-hidden transition-colors duration-500 border-y ${
      isDarkMode 
        ? 'bg-[#0f172a] border-slate-800' 
        : 'bg-slate-50 border-slate-200'
    }`}>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center space-x-1.5 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase text-blue-500 font-mono">
              <Compass size={11} className="animate-spin-slow" />
              <span>Architectural Case Studies</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
              Bespoke Structural Showcase
            </h2>
            <p className={`text-sm ${isDarkMode ? 'text-slate-450' : 'text-slate-505'}`}>
              Review our live, high-tolerated profile executions. Hover to view precise physical alignments and fabrication annotations.
            </p>
          </div>

          {/* SABS Verification badge */}
          <div className={`p-4 rounded-xl border flex items-center space-x-3 self-start md:self-auto ${
            isDarkMode ? 'bg-[#0a0f1d] border-slate-800' : 'bg-white border-slate-205'
          } shadow-sm`}>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 leading-snug">
              Verified SABS 1 Compliant Installations
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none font-sans">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer whitespace-nowrap ${
                  isSelected 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 scale-102' 
                    : isDarkMode 
                      ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-850' 
                      : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grid List with Smooth stagger effect */}
        <motion.div 
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p) => (
              <motion.div
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className={`group rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                  isDarkMode 
                    ? 'bg-slate-900/60 border-slate-800/80 hover:border-blue-500/45 hover:shadow-2xl hover:shadow-black' 
                    : 'bg-white border-slate-200 hover:border-blue-500/40 hover:shadow-xl'
                }`}
                onClick={() => setSelectedProject(p)}
              >
                
                {/* Visual Architectural Concept Banner representation */}
                <div className="relative h-56 flex flex-col justify-between p-5 overflow-hidden bg-slate-900 group">
                  {/* Real high-quality image with referrerPolicy to prevent blocking */}
                  <img 
                    src={p.imageUrl} 
                    alt={p.title} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    referrerPolicy="no-referrer"
                  />
                  {/* Beautiful overlay to keep text/blueprint perfectly readable */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${p.imageTheme} opacity-40 mix-blend-multiply pointer-events-none`} />
                  <div className="absolute inset-0 bg-slate-950/45 group-hover:bg-slate-950/25 transition-all duration-300 pointer-events-none" />

                  {/* Decorative structural vector layouts */}
                  <div className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />
                  <div className="absolute bottom-0 right-0 w-32 h-32 border-b border-r border-white/5 pointer-events-none" />

                  {/* Top categories and icons */}
                  <div className="flex items-center justify-between relative z-10">
                    <span className="bg-white/10 backdrop-blur-md text-white/90 text-[10px] font-bold tracking-widest font-mono uppercase px-2.5 py-1 rounded border border-white/10">
                      {p.category}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ZoomIn size={14} />
                    </div>
                  </div>

                  {/* Custom interactive blueprint style lines framing inside the thumbnail box */}
                  <div className="w-full h-1/2 border border-white/10 rounded relative flex items-center justify-center z-10">
                    <div className="absolute inset-x-0 h-[1px] bg-white/10 top-1/2" />
                    <div className="absolute inset-y-0 w-[1px] bg-white/10 left-1/2" />
                    <span className="text-[9px] font-mono text-white/50 tracking-tight select-none">ALUMIN PROFILE SCALE 1:1</span>
                  </div>

                  {/* Specs & profiles footer */}
                  <span className="text-[10px] font-mono text-white/75 font-medium relative z-10 truncate bg-slate-950/35 backdrop-blur-sm p-1 rounded w-fit border border-white/5">
                    Anodize: {p.profile}
                  </span>
                </div>

                {/* Card Text Descriptions */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center space-x-1.5 text-slate-400 font-bold tracking-wide uppercase text-[10px]">
                    <MapPin size={10} className="text-blue-500" />
                    <span>{p.location}</span>
                  </div>
                  
                  <h3 className={`text-base font-display font-extrabold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {p.title}
                  </h3>
                  
                  <p className={`text-[12px] line-clamp-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {p.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {p.tags.map((tg) => (
                      <span key={tg} className={`text-[9px] font-mono font-semibold px-2 py-0.5 rounded ${
                        isDarkMode ? 'bg-slate-800/80 text-blue-400 border border-slate-700/50' : 'bg-slate-100 text-blue-600 border border-slate-200'
                      }`}>
                        {tg}
                      </span>
                    ))}
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Detailed Case Study Dialog Overlay (AnimatePresence modal) */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={`relative w-full max-w-2xl rounded-3xl border overflow-hidden p-6 sm:p-8 ${
                  isDarkMode ? 'bg-[#0f172a] border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-805'
                } shadow-2xl`}
              >
                
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className={`absolute top-6 right-6 p-2 rounded-full border transition-colors cursor-pointer ${
                    isDarkMode ? 'border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white' : 'border-slate-200 hover:bg-slate-100 text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <X size={15} />
                </button>

                {/* Dialog Content */}
                <div className="space-y-6">
                  
                  {/* Category and title badges header */}
                  <div className="space-y-2 pt-2">
                    <div className="inline-flex items-center space-x-1.5 bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-xs font-bold tracking-widest font-mono uppercase">
                      <Sparkles size={11} />
                      <span>{selectedProject.category} Project File</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight">
                      {selectedProject.title}
                    </h3>
                    <div className="flex items-center space-x-1.5 text-xs text-slate-400 font-mono">
                      <MapPin size={10} className="text-blue-500" />
                      <span>{selectedProject.location}</span>
                    </div>
                  </div>

                  {/* Big visual block frame display */}
                  <div className="relative h-48 rounded-2xl p-6 flex flex-col justify-end border border-white/5 overflow-hidden bg-slate-900">
                    <img 
                      src={selectedProject.imageUrl} 
                      alt={selectedProject.title} 
                      className="absolute inset-0 w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${selectedProject.imageTheme} opacity-40 mix-blend-multiply pointer-events-none`} />
                    <div className="absolute inset-0 bg-slate-950/50 pointer-events-none" />
                    
                    <div className="relative z-10">
                      <div className="font-mono text-[10px] text-white/70 mb-1">SPECIFICATION MATRIX</div>
                      <div className="text-lg font-black text-white uppercase tracking-wider font-display">
                        {selectedProject.specs}
                      </div>
                    </div>
                  </div>

                  {/* Core description details */}
                  <div className="space-y-4">
                    <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-650'}`}>
                      {selectedProject.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 border-t border-slate-200 dark:border-slate-800 pt-4">
                      <div>
                        <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase block">Anodized Finishes</span>
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-205 py-0.5 inline-block border-b border-blue-500">
                          {selectedProject.profile}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase block">Approval Standards</span>
                        <span className="text-xs font-bold text-emerald-500 flex items-center space-x-1 py-0.5">
                          <CheckCircle2 size={12} />
                          <span>SABS-613 Quality Checked</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="flex space-x-2.5 pt-2">
                    <button
                      onClick={() => setSelectedProject(null)}
                      className={`flex-1 text-center py-3.5 rounded-xl border text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                        isDarkMode ? 'border-slate-800 bg-slate-900/60 hover:bg-slate-850 text-slate-300' : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      Dismiss Case
                    </button>
                    
                    <a
                      href="#quote"
                      onClick={() => setSelectedProject(null)}
                      className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl text-xs font-extrabold tracking-wider uppercase shadow-lg shadow-blue-500/10 transition-colors block"
                    >
                      Inquire Similar setup
                    </a>
                  </div>

                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
