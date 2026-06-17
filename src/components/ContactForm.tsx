import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, Sparkles } from 'lucide-react';

interface ContactFormProps {
  isDarkMode: boolean;
  prefilledDetails: string;
  selectedCategory: string;
  selectedProfile: string;
  userEmail: string;
}

export default function ContactForm({ isDarkMode, prefilledDetails, selectedCategory, selectedProfile, userEmail }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    category: 'doors',
    profile_color: 'charcoal',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [generatedQuoteID, setGeneratedQuoteID] = useState('');

  // Update Prefilled estimates automatically if users click Configurator outputs
  useEffect(() => {
    if (prefilledDetails) {
      setFormData(prev => ({
        ...prev,
        message: prefilledDetails,
        category: selectedCategory || 'doors',
        profile_color: selectedProfile || 'charcoal'
      }));
    }
  }, [prefilledDetails, selectedCategory, selectedProfile]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate sending structural request to estimating department
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setGeneratedQuoteID(`MS-${new Date().getFullYear()}-Q${Math.floor(Math.random() * 89000 + 10000)}`);
      
      // Auto scroll slightly to show client success badge
      setTimeout(() => {
        const el = document.getElementById('success-banner');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }, 1500);
  };

  // Pre-formatted Whatsapp link
  const whatsappLink = `https://wa.me/27821234567?text=${encodeURIComponent(
    `Hello Msenties Aluminium & Construction! My name is ${formData.name}. I would like to get a final project quote. Specs:\n- Phone: ${formData.phone}\n- Location: ${formData.location}\n- Note: ${formData.message || 'No additional specifications listed'}`
  )}`;

  return (
    <section id="quote" className={`py-24 relative overflow-hidden transition-colors duration-500 ${
      isDarkMode ? 'bg-[#0f172a] text-white' : 'bg-slate-50 text-slate-800'
    }`}>
      
      {/* Background detail mesh */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#3b82f6_1px,transparent_1px),linear-gradient(to_bottom,#3b82f6_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column - Direct Brand Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-1.5 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase text-blue-500 font-mono">
                <Clock size={11} className="animate-pulse" />
                <span>Quick 24-Hour Callback Promise</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight leading-none">
                Send Us Your <br />
                Project Details
              </h2>
              
              <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-650'}`}>
                Book a free on-site measurement and inspection. Our team will visit your home or business, measure everything accurately, confirm your design choices, and give you a final official quote.
              </p>
            </div>

            {/* Direct Information Grid */}
            <div className="space-y-4 font-sans">
              <div className={`p-4 rounded-xl border flex items-center space-x-4 ${
                isDarkMode ? 'bg-slate-905/60 border-slate-805/85' : 'bg-white border-slate-205'
              }`}>
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                  <Mail size={16} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Email Our Team</div>
                  <a href={`mailto:${userEmail}`} className="text-xs font-bold hover:text-blue-500 transition-colors">
                    {userEmail}
                  </a>
                </div>
              </div>

              <div className={`p-4 rounded-xl border flex items-center space-x-4 ${
                isDarkMode ? 'bg-slate-905/60 border-slate-805/85' : 'bg-white border-slate-205'
              }`}>
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                  <Phone size={16} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Call Our Workshop</div>
                  <span className="text-xs font-bold">+27 (0) 82 123 4567</span>
                </div>
              </div>

              <div className={`p-4 rounded-xl border flex items-center space-x-4 ${
                isDarkMode ? 'bg-slate-905/60 border-slate-805/85' : 'bg-white border-slate-205'
              }`}>
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Visit Our Workshop</div>
                  <span className="text-xs font-bold">Block 4, Industrial Gasket Avenue, Sandton, 2196</span>
                </div>
              </div>
            </div>

            {/* Professional Warranty Seal */}
            <div className={`p-5 rounded-2xl border border-dashed ${
              isDarkMode ? 'bg-blue-950/20 border-blue-500/20 text-blue-400' : 'bg-blue-50/50 border-blue-200 text-blue-800'
            }`}>
              <span className="text-xs font-bold uppercase tracking-wider block mb-1">5-Year Quality Guarantee</span>
              <p className="text-[10px] leading-relaxed opacity-85">
                We guarantee our paint coatings against sun peeling, aluminium joints against weld breaking, and sliding tracks against getting stuck for 5 full years.
              </p>
            </div>
          </div>

          {/* Right Column - Submission Lead-Capture Card */}
          <div className="lg:col-span-12 xl:col-span-7">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="contact-form-elements"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit}
                  className={`p-6 sm:p-10 rounded-3xl border shadow-2xl relative space-y-6 ${
                    isDarkMode ? 'bg-[#0f172a] border-slate-800/80 shadow-black' : 'bg-white border-slate-200'
                  }`}
                >
                  
                  {/* Visual Crosshair Aesthetic Layout decorations */}
                  <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-slate-700/20 pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-slate-700/20 pointer-events-none" />

                   {/* Header Title inside */}
                  <div className="space-y-1">
                    <h3 className="font-display font-extrabold text-lg uppercase tracking-wider">
                      Book a Free measurement
                    </h3>
                    <p className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Fill in your details below. Your calculator estimate can be loaded directly into the message box.
                    </p>
                  </div>

                  {/* Form fields Grid */}
                  <div className="grid sm:grid-cols-2 gap-5 pt-2">
                    
                    {/* Name */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Your Full Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="e.g. Sipho Nkosi"
                        className={`w-full text-xs font-semibold px-4 py-3 rounded-xl border focus:outline-none focus:border-blue-500 transition-colors ${
                          isDarkMode ? 'bg-slate-950 border-slate-850 text-white' : 'bg-slate-50 border-slate-250 text-slate-900'
                        }`}
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Contact Number</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        placeholder="e.g. +27 (0) 82 123 4567"
                        className={`w-full text-xs font-semibold px-4 py-3 rounded-xl border focus:outline-none focus:border-blue-500 transition-colors ${
                          isDarkMode ? 'bg-slate-950 border-slate-850 text-white' : 'bg-slate-50 border-slate-250 text-slate-900'
                        }`}
                      />
                    </div>

                    {/* Location Site suburb */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Your Suburb & City</label>
                      <input
                        type="text"
                        required
                        value={formData.location}
                        onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                        placeholder="e.g. Camps Bay / Sandton Hub"
                        className={`w-full text-xs font-semibold px-4 py-3 rounded-xl border focus:outline-none focus:border-blue-500 transition-colors ${
                          isDarkMode ? 'bg-slate-950 border-slate-850 text-white' : 'bg-slate-50 border-slate-250 text-slate-900'
                        }`}
                      />
                    </div>

                    {/* Category Selection Dropdown */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Product Installation Type</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                        className={`w-full text-xs font-semibold px-4 py-3 rounded-xl border focus:outline-none focus:border-blue-500 transition-colors ${
                          isDarkMode ? 'bg-slate-950 border-slate-850 text-white' : 'bg-slate-50 border-slate-250 text-slate-900'
                        }`}
                      >
                        <option value="doors">Folding / Sliding Patio Stack Doors</option>
                        <option value="windows">Heavy Window Casement Retrofits</option>
                        <option value="shopfront">Commercial Heavy Glass Shopfronts</option>
                        <option value="balustrades">Frameless Pool/Balcony Balustrades</option>
                        <option value="gates">Automated Slatted Privacy Gates</option>
                        <option value="other">Bespoke Architectural Extrusions</option>
                      </select>
                    </div>

                  </div>

                  {/* Profile Color select */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Aluminium Frame Colour</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-semibold">
                      {[
                        { id: 'charcoal', name: 'Charcoal Gray' },
                        { id: 'bronze', name: 'Classic Bronze' },
                        { id: 'natural', name: 'Anodized Silver' },
                        { id: 'white', name: 'Lustrous White' }
                      ].map((pr) => {
                        const isChosen = formData.profile_color === pr.id;
                        return (
                          <button
                            type="button"
                            key={pr.id}
                            onClick={() => setFormData(prev => ({ ...prev, profile_color: pr.id }))}
                            className={`p-2.5 rounded-lg border text-center cursor-pointer transition-colors ${
                              isChosen 
                                ? 'border-blue-500 bg-blue-500/5 text-blue-500 font-bold' 
                                : isDarkMode ? 'border-slate-800 hover:border-slate-750 bg-slate-950' : 'border-slate-205 hover:bg-slate-100 bg-white'
                            }`}
                          >
                            {pr.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Textarea detail details */}
                  <div className="space-y-1.5 text-left">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Project Notes & Measurements (if known)</label>
                      {prefilledDetails && (
                        <span className="text-[9px] font-mono font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                          Estimate loaded
                        </span>
                      )}
                    </div>
                    
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                      placeholder="e.g. Folding door opening is roughly 3m wide x 2.1m high. We need you to break out the old steel windows."
                      className={`w-full text-xs font-semibold px-4 py-3 rounded-xl border focus:outline-none focus:border-blue-500 transition-colors ${
                        isDarkMode ? 'bg-slate-950 border-slate-850 text-white' : 'bg-slate-50 border-slate-250 text-slate-900'
                      }`}
                    />
                  </div>

                  {/* Submit Button indicators */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-3.5 sm:py-4 rounded-xl text-xs sm:text-sm uppercase tracking-widest transition-all shadow-xl shadow-blue-550/10 flex items-center justify-center space-x-2 shrink-0 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="animate-pulse">Sending Inquiry...</span>
                    ) : (
                      <>
                        <Send size={13} className="animate-pulse" />
                        <span>Send Details to Workshop</span>
                      </>
                    )}
                  </button>

                  <div className="text-center">
                    <span className="text-[10px] text-slate-400 font-mono">- OR CHAT ON WHATSAPP -</span>
                  </div>

                  {/* Whatsapp Direct link */}
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-xl text-xs uppercase tracking-widest transition-colors flex items-center justify-center space-x-2 shrink-0"
                  >
                    <span>Send to Us on WhatsApp</span>
                  </a>

                </motion.form>
              ) : (
                <motion.div
                  key="contact-success-banner"
                  id="success-banner"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`p-8 sm:p-12 rounded-3xl border text-center space-y-6 ${
                    isDarkMode ? 'bg-[#0a0f1d] border-blue-500/25 text-white' : 'bg-blue-50/50 border-blue-200 text-slate-800'
                  }`}
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-500 mx-auto">
                    <CheckCircle size={32} className="animate-bounce" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-black text-2xl uppercase tracking-wider">
                      Details Sent Successfully!
                    </h3>
                    
                    <p className={`text-xs max-w-md mx-auto leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-650'}`}>
                      We have received your request. One of our specialists will contact you soon to finalize your design choices and book your free on-site measurement.
                    </p>
                  </div>

                  {/* Quote ID panel */}
                  <div className={`p-4 rounded-xl max-w-sm mx-auto font-mono text-xs border ${
                    isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-350' : 'bg-white border-slate-205 text-slate-700'
                  }`}>
                    <div className="text-[10px] text-slate-500 uppercase font-bold mb-1">Your Reference Number</div>
                    <span className="font-black text-blue-500 select-all text-sm">{generatedQuoteID}</span>
                  </div>

                  {/* Direct WhatsApp follow-up */}
                  <div className="pt-2 space-y-3">
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition-colors shadow-lg"
                    >
                      <span>Chat on WhatsApp</span>
                    </a>
                    
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="block text-center text-slate-400 hover:text-white text-[10px] uppercase font-bold tracking-widest mx-auto underline cursor-pointer"
                    >
                      Configure another setup
                    </button>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
