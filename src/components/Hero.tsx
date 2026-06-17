import { motion } from 'motion/react';
import { ShieldCheck, HardHat, Compass, Sparkles, Sliders, ArrowUpRight } from 'lucide-react';

interface HeroProps {
  isDarkMode: boolean;
  onExploreEstimatedPrice: () => void;
}

export default function Hero({ isDarkMode, onExploreEstimatedPrice }: HeroProps) {
  return (
    <section className={`relative overflow-hidden py-24 lg:py-32 cursor-default ${
      isDarkMode 
        ? 'bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white' 
        : 'bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-800'
    }`}>
      
      {/* Structural blueprint visual line pattern overlays */}
      <div className="absolute inset-0 z-0">
        <div className={`absolute inset-0 opacity-[0.03] ${
          isDarkMode ? 'bg-[linear-gradient(to_right,#3b82f6_1px,transparent_1px),linear-gradient(to_bottom,#3b82f6_1px,transparent_1px)]' : 'bg-[linear-gradient(to_right,#0284c7_1px,transparent_1px),linear-gradient(to_bottom,#0284c7_1px,transparent_1px)]'
        } bg-[size:40px_40px]`} />
        
        {/* Sleek radial lights in corners */}
        <div className={`absolute -top-40 -left-40 w-96 h-96 rounded-full blur-[160px] opacity-20 ${
          isDarkMode ? 'bg-blue-600' : 'bg-sky-400'
        }`} />
        <div className={`absolute bottom-0 right-10 w-80 h-80 rounded-full blur-[180px] opacity-20 ${
          isDarkMode ? 'bg-sky-500' : 'bg-blue-300'
        }`} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Hero Copy Block */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Tagline Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/25 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase text-blue-500 font-mono"
            >
              <Sparkles size={11} className="animate-pulse" />
              <span>Architectural Rigor. Bespoke Craftsmanship.</span>
            </motion.div>

            {/* Massive Heading with Space Grotesk Font and gradient text */}
            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-[1.08]"
              >
                Heavy Aluminium Work <br />
                <span className="bg-gradient-to-r from-blue-500 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                  Measured to the Millimetre
                </span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className={`text-lg sm:text-xl font-light max-w-2xl mx-auto lg:mx-0 ${
                  isDarkMode ? 'text-slate-350' : 'text-slate-650'
                }`}
              >
                No templates, no standard cuts. We build industrial shopfronts, custom multi-pane stack doors, and general building extensions engineered to elevate physical property spaces.
              </motion.p>
            </div>

            {/* Core Architectural Pillars */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 xl:gap-6 pt-2"
            >
              <div className={`p-4 rounded-xl border text-left ${
                isDarkMode ? 'bg-[#1e293b]/50 border-slate-800/60' : 'bg-white border-slate-200'
              } shadow-sm`}>
                <ShieldCheck className="text-blue-500 mb-2" size={18} />
                <div className={`font-mono font-bold text-xs uppercase tracking-wide ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>SABS Approved</div>
                <div className="text-[10px] text-slate-500 font-medium">Profile certified systems</div>
              </div>

              <div className={`p-4 rounded-xl border text-left ${
                isDarkMode ? 'bg-[#1e293b]/50 border-slate-800/60' : 'bg-white border-slate-200'
              } shadow-sm`}>
                <Compass className="text-blue-500 mb-2" size={18} />
                <div className={`font-mono font-bold text-xs uppercase tracking-wide ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>Bespoke Engineering</div>
                <div className="text-[10px] text-slate-500 font-medium">Designed to exact drawings</div>
              </div>

              <div className={`col-span-2 sm:col-span-1 p-4 rounded-xl border text-left ${
                isDarkMode ? 'bg-[#1e293b]/50 border-slate-800/60' : 'bg-white border-slate-200'
              } shadow-sm`}>
                <HardHat className="text-blue-500 mb-2" size={18} />
                <div className={`font-mono font-bold text-xs uppercase tracking-wide ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>Turn-Key Teams</div>
                <div className="text-[10px] text-slate-500 font-medium font-sans">Masonry & fitting resolved</div>
              </div>
            </motion.div>

            {/* Premium CTA Panel */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <button
                onClick={onExploreEstimatedPrice}
                className="w-full sm:w-auto text-center bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-8 py-4 rounded-lg shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all flex items-center justify-center space-x-2.5 group cursor-pointer font-mono text-sm tracking-wide uppercase"
              >
                <span>Launch Price Estimate</span>
                <Sliders size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
              
              <a
                href="#quote"
                className={`w-full sm:w-auto text-center border font-bold px-8 py-4 rounded-lg transition-all flex items-center justify-center space-x-2 ${
                  isDarkMode 
                    ? 'border-slate-700 hover:bg-slate-800 text-slate-200' 
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <span>Request Inspection</span>
                <ArrowUpRight size={14} />
              </a>
            </motion.div>

          </div>

          {/* Majestic Hero Architectural Preview Model Mockup */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, rotate: -1 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="relative w-full max-w-[420px] aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl bg-slate-950 p-[1px] group"
            >
              {/* Spinning perimeter laser glowing trace */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-sky-400 to-indigo-500 opacity-60 rounded-2xl animate-spin-slow" style={{ animationDuration: '8s' }} />
              
              {/* Inner container design */}
              <div className="relative w-full h-full bg-[#0a0f1d] rounded-2xl p-6 flex flex-col justify-between overflow-hidden">
                {/* Visual architectural crosshairs or grids */}
                <div className="absolute top-4 left-4 font-mono text-[9px] text-[#3b82f6]/40 tracking-widest">
                  SYS_CALIBRATION: ACTIVE [±0.04mm]
                </div>
                <div className="absolute bottom-4 right-4 font-mono text-[9px] text-emerald-500/60 tracking-widest flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping absolute -left-3" />
                  <span>QC PASSED</span>
                </div>

                {/* Simulated Glass Panel Layout Frame */}
                <div className="my-auto relative flex items-center justify-center h-56 w-full border border-blue-500/20 bg-blue-500/5 rounded-lg overflow-hidden">
                  {/* Grid lines inside */}
                  <div className="absolute inset-0 flex">
                    <div className="w-1/3 border-r border-blue-500/20 h-full relative">
                      <div className="absolute top-2 left-2 text-[8px] font-mono text-blue-500/40">PANEL A</div>
                    </div>
                    <div className="w-1/3 border-r border-blue-500/20 h-full relative">
                      <div className="absolute top-2 left-2 text-[8px] font-mono text-blue-500/40">PANEL B</div>
                    </div>
                    <div className="w-1/3 h-full relative">
                      <div className="absolute top-2 left-2 text-[8px] font-mono text-blue-500/40">PANEL C</div>
                    </div>
                  </div>

                  {/* Highlight dynamic frame outline cursor */}
                  <motion.div 
                    className="absolute inset-[8px] border-2 border-dashed border-blue-500/50 rounded pointer-events-none"
                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  <div className="absolute inset-x-0 bottom-4 text-center font-mono text-[10px] text-blue-400 font-bold bg-[#0d1527] border border-blue-500/30 px-3 py-1 rounded w-fit mx-auto shadow-lg shadow-blue-950/40">
                    Bespoke Folding Glass Stack (3-Pane)
                  </div>
                </div>

                {/* Project Brief Stat */}
                <div className="space-y-3 relative z-10 pt-4 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Profile Style</span>
                    <span className="text-xs font-semibold text-slate-300">Architectural Charcoal</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Wind Resistance</span>
                    <span className="text-xs font-semibold text-sky-400">Up to 2400 Pascals</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Thermal Lock</span>
                    <span className="text-xs font-semibold text-indigo-400 font-mono">U-Value 1.4 W/m²K</span>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
