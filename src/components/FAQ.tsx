import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Clock, ShieldCheck, Wrench } from 'lucide-react';

interface FAQProps {
  isDarkMode: boolean;
}

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  icon: React.ReactNode;
}

export default function FAQ({ isDarkMode }: FAQProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const faqData: FAQItem[] = [
    {
      id: 'faq-turnaround',
      question: "How long does it take from order to installation?",
      answer: "For standard aluminium doors and windows, it takes about 10 to 15 working days for direct fabrication inside our workshop. Custom folding stacking doors, specialty shopfront layouts, or customized sandblasted safety glass setups might take up to 21 working days. We communicate progress with you every second day.",
      category: "Turnaround Times",
      icon: <Clock className="text-blue-500 shrink-0" size={16} />
    },
    {
      id: 'faq-installation',
      question: "Do you break out our old steel or wooden frames, or do we hire our own builder?",
      answer: "We offer a complete, all-in-one building modification service! Our dedicated crew will carefully break out your rotting wooden or rusted steel frames, install heavy-duty concrete lintels to safely support the upper brickwork if necessary, fit your beautiful new aluminium frames airtight, plaster up the brickwork edges, and cart away all of the rubble so your property remains neat and clean.",
      category: "Installation Process",
      icon: <Wrench className="text-blue-500 shrink-0" size={16} />
    },
    {
      id: 'faq-maintenance',
      question: "How do I clean and maintain my new aluminium doors and windows?",
      answer: "Aluminium is exceptionally low maintenance! Just wipe down the powder-coated frames using warm, soapy water and a soft microfibre cloth once every few months to remove surface dust. Never use highly acidic steel wool or abrasive scourers. For sliding or stacking doors, simply sweep or vacuum any loose sand or stones out of the floor tracks occasionally to keep the rollers sliding silently.",
      category: "Product Maintenance",
      icon: <ShieldCheck className="text-blue-500 shrink-0" size={16} />
    },
    {
      id: 'faq-safety',
      question: "Is your safety glass fully SABS approved and compliant with local building rules?",
      answer: "Yes, 100% SABS approved! We install top-quality certified safety glass (tempered or laminated shatterproof) as standard for all architectural doors and low-level glazing. All configurations strictly conform to SANS 10400-N safety standards, safeguarding your family against accidental impact and ensuring supreme insulation against wind, dust, and rain.",
      category: "Safety Regulations",
      icon: <HelpCircle className="text-blue-500 shrink-0" size={16} />
    },
    {
      id: 'faq-online-estimate',
      question: "Is the online cost estimate final, and are on-site measurements free?",
      answer: "Our direct online cost estimator uses live material rates and professional fitting calculations, making it highly accurate for pricing your project! However, before we begin cutting your profiles, we send a technician to perform a completely free, millimeter-perfect physical measurement to check levels, support beams, or damp-proofing. This ensures a flawless fit.",
      category: "Pricing & Booking",
      icon: <ChevronDown className="text-blue-500 shrink-0" size={16} />
    }
  ];

  const toggleFAQ = (id: string) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <section id="faq" className={`py-24 relative overflow-hidden transition-colors duration-500 border-b ${
      isDarkMode ? 'bg-[#0a0f1d] text-white border-slate-900/60' : 'bg-slate-50 border-slate-200'
    }`}>
      {/* Decorative ambient blobs */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* FAQ Header titles */}
        <div className="text-center space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-blue-500/10 border border-blue-500/20 text-blue-500 font-mono"
          >
            <HelpCircle size={11} />
            <span>Got Questions? We Have Answers</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight"
          >
            Frequently Asked Questions
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={`text-sm max-w-2xl mx-auto ${isDarkMode ? 'text-slate-400' : 'text-slate-650'}`}
          >
            Learn more about our everyday manufacturing times, SABS safety checks, sliding door maintenance, and how we handle messy wall breakout setups cleanly.
          </motion.p>
        </div>

        {/* Accordion Layout Block */}
        <div className="space-y-4">
          {faqData.map((item, index) => {
            const isOpen = openId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen 
                    ? isDarkMode 
                      ? 'bg-slate-900 border-blue-500/40 shadow-lg shadow-blue-500/5' 
                      : 'bg-white border-blue-200 shadow-md'
                    : isDarkMode 
                      ? 'bg-[#0f172a]/40 border-slate-800 hover:border-slate-700/80 hover:bg-[#0f172a]/60' 
                      : 'bg-white border-slate-200/80 hover:border-slate-350 hover:shadow-sm'
                }`}
              >
                {/* Accordion Trigger Button */}
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full text-left px-5 sm:px-6 py-5 flex items-center justify-between space-x-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center space-x-3.5">
                    <div className={`p-2 rounded-lg transition-colors ${
                      isOpen 
                        ? 'bg-blue-500/10 text-blue-500' 
                        : isDarkMode ? 'bg-slate-950/55 text-slate-400' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {item.icon}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold font-mono tracking-wider uppercase text-blue-500 block mb-0.5">
                        {item.category}
                      </span>
                      <h3 className={`text-xs sm:text-sm font-bold tracking-tight leading-snug transition-colors ${
                        isOpen 
                          ? 'text-blue-500 dark:text-blue-400' 
                          : isDarkMode ? 'text-slate-200' : 'text-slate-800'
                      }`}>
                        {item.question}
                      </h3>
                    </div>
                  </div>
                  
                  {/* Rotating Arrow indicator */}
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2, ease: 'easeInOut' }}
                    className={`shrink-0 p-1.5 rounded-full ${
                      isOpen
                        ? 'bg-blue-500/10 text-blue-500'
                        : isDarkMode ? 'text-slate-500 hover:text-slate-300' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    <ChevronDown size={14} />
                  </motion.div>
                </button>

                {/* Collapsible Content Section */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className={`px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-[13px] leading-relaxed border-t ${
                        isDarkMode 
                          ? 'border-slate-800/80 text-slate-300' 
                          : 'border-slate-100 text-slate-600'
                      }`}>
                        <p>{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
