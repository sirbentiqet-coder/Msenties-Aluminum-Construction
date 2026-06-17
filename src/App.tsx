import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MessageSquare, ShieldCheck, HardHat, Sliders, MapPin, Phone, Award } from 'lucide-react';
import { ActiveSection } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Estimator from './components/Estimator';
import Portfolio from './components/Portfolio';
import Feedback from './components/Feedback';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('home');
  const [isDarkMode, setIsDarkMode] = useState(true); // Fancy dark mode by default!

  // Communication states between Estimator and ContactForm
  const [prefilledDetails, setPrefilledDetails] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('doors');
  const [selectedProfile, setSelectedProfile] = useState('charcoal');

  // Hardcoded verified user metadata
  const userEmail = "sirbentiqet@gmail.com";

  // Apply dark class to body tag
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Synchronise active navigation indicators on passive scrolls
  useEffect(() => {
    const handleScroll = () => {
      const sections: ActiveSection[] = ['home', 'services', 'estimator', 'portfolio', 'reviews', 'quote'];
      const scrollPosition = window.scrollY + 220;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleEstimateRequest = (details: string, category: string, profile: string) => {
    setPrefilledDetails(details);
    setSelectedCategory(category);
    setSelectedProfile(profile);
    
    // Smooth scroll to quote bottom section
    const el = document.getElementById('quote');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  return (
    <div className={`min-h-screen font-sans antialiased overflow-x-hidden transition-colors duration-500 ${
      isDarkMode ? 'bg-[#0a0f1d] text-slate-100' : 'bg-slate-50 text-slate-800'
    }`}>
      
      {/* Header element */}
      <Header 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
      />

      <main className="relative">
        
        {/* Intrinsic structural background highlight dots for fancy branding */}
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent z-10" />

        {/* Home Intro hero area */}
        <div id="home">
          <Hero 
            isDarkMode={isDarkMode} 
            onExploreEstimatedPrice={() => {
              setActiveSection('estimator');
              const el = document.getElementById('estimator');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </div>

        {/* Specialized Capabilities Services Block */}
        <div id="services">
          <Services 
            isDarkMode={isDarkMode}
            onExploreEstimatedPrice={() => {
              setActiveSection('estimator');
              const el = document.getElementById('estimator');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </div>

        {/* Interactive Estimator Cost Sandbox */}
        <div id="estimator">
          <Estimator 
            isDarkMode={isDarkMode}
            onRequestQuoteWithDetails={handleEstimateRequest}
          />
        </div>

        {/* Portfolio / Architectural case show room */}
        <div id="portfolio">
          <Portfolio isDarkMode={isDarkMode} />
        </div>

        {/* Client Appraisals & SABS Integrity Board */}
        <div id="reviews">
          <Feedback isDarkMode={isDarkMode} />
        </div>

        {/* Frequently Asked Questions Accordion Section */}
        <FAQ isDarkMode={isDarkMode} />

        {/* Contact form & specifications dispatcher bureau */}
        <div id="quote">
          <ContactForm 
            isDarkMode={isDarkMode}
            prefilledDetails={prefilledDetails}
            selectedCategory={selectedCategory}
            selectedProfile={selectedProfile}
            userEmail={userEmail}
          />
        </div>

      </main>

      {/* Footer layout */}
      <Footer 
        isDarkMode={isDarkMode} 
        setActiveSection={setActiveSection}
        userEmail={userEmail}
      />

      {/* Beautiful Floating Interactive Quick-Access Action Ring */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
        {/* Floating whatsapp fast link */}
        <motion.a
          href={`https://wa.me/27821234567?text=${encodeURIComponent("Hello! I am viewing your premium website and would like a custom aluminium appraisal consultation.")}`}
          target="_blank"
          rel="noreferrer"
          className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-2xl hover:bg-emerald-700 transition-all font-mono"
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          title="Direct WhatsApp Estimator Connection"
        >
          <MessageSquare size={19} />
        </motion.a>
      </div>

    </div>
  );
}
