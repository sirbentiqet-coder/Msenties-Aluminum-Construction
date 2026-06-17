import { motion } from 'motion/react';
import { Sun, Moon, Sparkles, Hammer, Layers, ShieldAlert, Award } from 'lucide-react';
import { ActiveSection } from '../types';

interface HeaderProps {
  activeSection: ActiveSection;
  setActiveSection: (section: ActiveSection) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Header({ activeSection, setActiveSection, isDarkMode, toggleDarkMode }: HeaderProps) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'estimator', label: 'Price Estimator' },
    { id: 'portfolio', label: 'Case Studies' },
    { id: 'reviews', label: 'Qualifications' },
  ] as const;

  return (
    <header className={`sticky top-0 z-50 transition-colors duration-500 backdrop-blur-md border-b ${
      isDarkMode 
        ? 'bg-[#0f172a]/90 border-slate-800/80 shadow-[0_1px_15px_rgba(0,0,0,0.5)]' 
        : 'bg-white/90 border-slate-200/80 shadow-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo with sophisticated animation */}
          <motion.a 
            href="#home" 
            onClick={() => setActiveSection('home')}
            className="flex items-center space-x-3 group cursor-pointer"
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative flex items-center justify-center w-11 h-11 rounded-lg bg-blue-600 overflow-hidden shadow-lg shadow-blue-500/20">
              <motion.div 
                className="absolute inset-0 bg-gradient-to-tr from-blue-700 to-sky-400"
                animate={{ rotate: [0, 90, 180, 270, 360] }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              />
              <div className="relative z-10 flex items-center justify-center font-mono text-white text-lg font-black tracking-tighter">
                <span className="text-xl">M</span>
              </div>
              <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-white/50" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-white/50" />
            </div>

            <div className="flex flex-col">
              <div className="flex items-center space-x-1.5">
                <span className={`text-xl font-display font-black tracking-tight ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  MSENTIES
                </span>
               
              </div>
              <span className="text-[10px] font-bold tracking-[0.22em] text-blue-500 uppercase font-mono -mt-1">
                ALUMINIUM & CONSTRUCTION
              </span>
            </div>
          </motion.a>

          {/* Desktop Navigation Link Highlighters */}
          <nav className="hidden md:flex items-center space-x-1 font-sans">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    const el = document.getElementById(item.id);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`relative px-4 py-2 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                    isActive 
                      ? (isDarkMode ? 'text-white' : 'text-slate-900') 
                      : (isDarkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900')
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBackground"
                      className={`absolute inset-0 rounded-lg -z-10 ${
                        isDarkMode ? 'bg-slate-800/60' : 'bg-slate-100'
                      }`}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-3 right-3 h-[2px] bg-blue-500"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center space-x-4">
            {/* Dark Mode Switcher */}
            <motion.button
              onClick={toggleDarkMode}
              className={`p-2.5 rounded-lg border cursor-pointer transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-slate-800/80 border-slate-700/80 text-amber-400 hover:bg-slate-700' 
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title={isDarkMode ? 'Switch to Light Worksite' : 'Switch to Dark Tech Visuals'}
            >
              {isDarkMode ? <Sun size={17} className="animate-spin-slow" /> : <Moon size={17} />}
            </motion.button>

            {/* Premium Contact Button */}
            <motion.button
              onClick={() => {
                setActiveSection('quote');
                const el = document.getElementById('quote');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-gradient-to-r from-blue-600 to-sky-500 text-white px-5 py-2.5 rounded-lg text-sm font-extrabold tracking-wide uppercase shadow-lg shadow-blue-500/20 hover:from-blue-700 hover:to-sky-600 transition-all font-mono flex items-center space-x-1.5 cursor-pointer"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              <Sparkles size={13} className="animate-pulse" />
              <span>Get Estimate</span>
            </motion.button>
          </div>

        </div>
      </div>
    </header>
  );
}
