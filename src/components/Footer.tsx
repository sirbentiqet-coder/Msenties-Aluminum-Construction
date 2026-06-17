import { motion } from 'motion/react';
import { ShieldCheck, Award, Layers, Sparkles } from 'lucide-react';
import { ActiveSection } from '../types';

interface FooterProps {
  isDarkMode: boolean;
  setActiveSection: (section: ActiveSection) => void;
  userEmail: string;
}

export default function Footer({ isDarkMode, setActiveSection, userEmail }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNav = (section: ActiveSection) => {
    setActiveSection(section);
    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className={`transition-all duration-500 border-t ${
      isDarkMode 
        ? 'bg-[#0f172a] border-slate-900 text-slate-400' 
        : 'bg-white border-slate-200 text-slate-500'
    }`}>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Dynamic upper grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-200/50 dark:border-slate-800/80">
          
          {/* Brand description column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-mono text-white text-sm font-black tracking-tight">
                M
              </div>
              <span className={`text-base font-display font-extrabold tracking-tight ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                MSENTIES ALUMINIUM & CONSTRUCTION
              </span>
            </div>
            
            <p className="text-xs leading-relaxed max-w-sm">
              We process high-grade architectural aluminium profiles and execute turnkey structural construction. Our SABS-compliant installations are built of zero-tolerance calibration specifications.
            </p>

            <div className="flex items-center space-x-2 text-emerald-500 text-[10px] uppercase font-bold tracking-widest font-mono">
              <ShieldCheck size={12} />
              <span>SABS 613 QA certified</span>
            </div>
          </div>

          {/* Quick Navigations Links */}
          <div className="md:col-span-3 space-y-3 text-left">
            <h4 className={`text-xs font-mono font-bold tracking-widest uppercase ${
              isDarkMode ? 'text-slate-200' : 'text-slate-850'
            }`}>
              Navigations
            </h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <button onClick={() => handleNav('home')} className="hover:text-blue-500 transition-colors cursor-pointer">
                  Intro Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('services')} className="hover:text-blue-500 transition-colors cursor-pointer">
                  Structural Services
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('estimator')} className="hover:text-blue-500 transition-colors cursor-pointer">
                  Price Estimator
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('portfolio')} className="hover:text-blue-500 transition-colors cursor-pointer">
                  Case Studies
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('reviews')} className="hover:text-blue-500 transition-colors cursor-pointer">
                  Qualifications Board
                </button>
              </li>
            </ul>
          </div>

          {/* Standards details */}
          <div className="md:col-span-4 space-y-3">
            <h4 className={`text-xs font-mono font-bold tracking-widest uppercase ${
              isDarkMode ? 'text-slate-200' : 'text-slate-850'
            }`}>
              Worksite Inquiries
            </h4>
            <div className="space-y-1.5 text-xs font-medium">
              <p>Email: <a href={`mailto:${userEmail}`} className="hover:text-blue-500 select-all font-bold transition-all underline">{userEmail}</a></p>
              <p>Telephone: <span className="font-bold">+27 71 096 8195</span></p>
              <p>Trading Hours: <span className="text-slate-400">08:00 - 17:00 (Mon - Fri)</span></p>
            </div>
          </div>

        </div>

        {/* Lower row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-sans font-medium">
          <p>&copy; {currentYear} Msenties Aluminium & Construction Ltd. All rights reserved.</p>
          <div className="flex items-center space-x-1.5 text-slate-400 dark:text-slate-500 mt-4 sm:mt-0">
            <Award size={12} className="text-blue-500" />
            <span>Built to zero-distortion architectural specifications</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
