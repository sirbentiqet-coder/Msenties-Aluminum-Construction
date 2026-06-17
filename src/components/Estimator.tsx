import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sliders, Info, HelpCircle, Layers, Clipboard, AlertTriangle, 
  HelpCircle as HelpIcon, Sparkles, Printer, ArrowRight, CheckCircle2,
  FileCheck2, DollarSign, PenTool, Layout, ChevronRight, Check, Hammer
} from 'lucide-react';
import { PRODUCT_OPTIONS, PROFILE_OPTIONS, GLASS_OPTIONS } from '../mockData';
import { ProductType, ProfileColor, GlassType, EstimatorState, EstimateResult } from '../types';

interface EstimatorProps {
  isDarkMode: boolean;
  onRequestQuoteWithDetails: (details: string, category: string, profile: string) => void;
}

export default function Estimator({ isDarkMode, onRequestQuoteWithDetails }: EstimatorProps) {
  // Initial state config
  const defaultProduct = PRODUCT_OPTIONS[0];
  const [state, setState] = useState<EstimatorState>({
    productType: 'folding-door',
    profileColor: 'charcoal',
    glassType: 'clear',
    width: defaultProduct.defaultWidth,
    height: defaultProduct.defaultHeight,
    includeInstallation: true,
    requiresDemolition: false,
  });

  const [copiedInvoice, setCopiedInvoice] = useState(false);

  const selectedProduct = useMemo(() => {
    return PRODUCT_OPTIONS.find(p => p.id === state.productType) || defaultProduct;
  }, [state.productType]);

  const selectedProfile = useMemo(() => {
    return PROFILE_OPTIONS.find(p => p.id === state.profileColor) || PROFILE_OPTIONS[0];
  }, [state.profileColor]);

  const selectedGlass = useMemo(() => {
    return GLASS_OPTIONS.find(g => g.id === state.glassType) || GLASS_OPTIONS[0];
  }, [state.glassType]);

  // Handle product category switches which requires recalibrating default height/widths
  const handleProductChange = (type: ProductType) => {
    const nextProduct = PRODUCT_OPTIONS.find(p => p.id === type) || defaultProduct;
    setState(prev => ({
      ...prev,
      productType: type,
      width: nextProduct.defaultWidth,
      height: nextProduct.defaultHeight,
    }));
  };

  // Live Pricing Engine Formulas
  const calculation: EstimateResult = useMemo(() => {
    const area = state.width * state.height;
    
    // Core Base frame pricing
    const baseCost = area * selectedProduct.basePricePerSqm;
    
    // Apply profile material premium factor
    const profilePremium = baseCost * (selectedProfile.premiumFactor - 1);
    
    // Glass square meter cost
    const glassCost = area * selectedGlass.pricePerSqm;
    
    // Specialized Demolition fee
    const demolitionCost = state.requiresDemolition ? (area * 850 + 1200) : 0;
    
    // Professional Fitting Installation fee
    const installationCost = state.includeInstallation ? (baseCost * 0.15 + area * 450) : 0;
    
    const subtotal = baseCost + profilePremium + glassCost + demolitionCost + installationCost;
    const vatAmount = subtotal * 0.15; // South African VAT is 15%
    const total = subtotal + vatAmount;

    // Delivery days estimation
    const minEstimatedDays = Math.ceil(area * 1.5 + (state.requiresDemolition ? 3 : 2));
    const maxEstimatedDays = minEstimatedDays + 4;

    return {
      baseCost,
      profilePremium,
      glassCost,
      demolitionCost,
      installationCost,
      vatAmount,
      subtotal,
      total,
      minEstimatedDays,
      maxEstimatedDays
    };
  }, [state, selectedProduct, selectedProfile, selectedGlass]);

  // Generate copyable text structured quote
  const handleCopyQuote = () => {
    const textQuote = `
==============================================
MSENTIES ALUMINIUM & CONSTRUCTION ESTIMATE
Quote Estimate Ref: MS-${new Date().getFullYear()}-EST${Math.floor(Math.random() * 8999 + 1000)}
==============================================
[Item Chosen]: ${selectedProduct.name}
[Measurements]: ${state.width.toFixed(2)}m Wide x ${state.height.toFixed(2)}m High (Total size: ${(state.width * state.height).toFixed(2)}m²)
[Frame Colour]: ${selectedProfile.name}
[Glass Type]: ${selectedGlass.name}
[Include Delivery & Installation]: ${state.includeInstallation ? 'Yes' : 'No'}
[Remove Old Steel/Wood Frames]: ${state.requiresDemolition ? 'Yes' : 'No'}

----------------- PRICE BREAKDOWN -----------------
Basic Aluminium Frame Cost: R ${calculation.baseCost.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
Special Paint Colour Premium: R ${calculation.profilePremium.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
Safety Glass Option: R ${calculation.glassCost.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
Delivery & Installation Cost: R ${calculation.installationCost.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
Older Frame Removal & Prep: R ${calculation.demolitionCost.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
---------------------------------------------------
Price Before VAT: R ${calculation.subtotal.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
VAT (15%): R ${calculation.vatAmount.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
===================================================
ESTIMATED TOTAL PRICE: R ${calculation.total.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
Estimated Wait Time: ${calculation.minEstimatedDays} - ${calculation.maxEstimatedDays} Working Days
===================================================
*Note: This is an instant estimate. Final pricing will be confirmed during on-site measurement.
    `;
    navigator.clipboard.writeText(textQuote);
    setCopiedInvoice(true);
    setTimeout(() => setCopiedInvoice(false), 3000);
  };

  // Pre-load parameters into the Contact Form bottom of page
  const handleApplyToContact = () => {
    const details = `Product: ${selectedProduct.name}, Size: ${state.width}m x ${state.height}m, Color: ${selectedProfile.name}, Glass: ${selectedGlass.name}, Demolition: ${state.requiresDemolition ? 'Yes' : 'No'}, Installation: ${state.includeInstallation ? 'Yes' : 'No'}. Live calculated estimate R ${calculation.total.toLocaleString()}`;
    onRequestQuoteWithDetails(details, state.productType, state.profileColor);
  };

  return (
    <section id="estimator" className={`py-24 relative overflow-hidden transition-colors duration-500 ${
      isDarkMode ? 'bg-[#0f172a] text-white' : 'bg-slate-50 text-slate-800'
    }`}>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Animated Introductory Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-1.5 bg-blue-500/15 border border-blue-500/25 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase text-blue-500 font-mono"
          >
            <PenTool size={10} />
            <span>Simple Price Estimator</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Get an Instant Price Estimate
          </h2>
          
          <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-650'}`}>
            Pick a door or window, drag the sliders to your measurements, and see a reliable estimate. Includes SABS-approved materials, optional fitting service, and VAT.
          </p>
        </div>

        {/* Core Configurator Sandbox Container */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column - Custom Selection Sliders and Selects */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Structural Product Selection */}
            <div className={`p-6 rounded-2xl border transition-all duration-300 ${
              isDarkMode ? 'bg-slate-900/60 border-slate-800/80' : 'bg-white border-slate-200'
            }`}>
              <div className="flex items-center space-x-2.5 mb-5">
                <div className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center font-mono text-xs font-bold border border-blue-500/20">
                  01
                </div>
                <h3 className="font-display font-bold text-base uppercase tracking-wider">Step 1: Choose Your Door or Window</h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {PRODUCT_OPTIONS.map((prod) => {
                  const isChecked = state.productType === prod.id;
                  return (
                    <button
                      key={prod.id}
                      onClick={() => handleProductChange(prod.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between h-28 cursor-pointer ${
                        isChecked 
                          ? 'border-blue-500 bg-blue-500/5 shadow-md shadow-blue-500/5' 
                          : isDarkMode ? 'border-slate-800 hover:border-slate-705 bg-slate-950/20 hover:bg-slate-950/40' : 'border-slate-100 hover:border-slate-200 bg-slate-50 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className={`text-[10px] font-mono font-bold tracking-wider uppercase ${isChecked ? 'text-blue-500' : 'text-slate-400'}`}>
                          {prod.id.replace('-', ' ')}
                        </span>
                        {isChecked && (
                          <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center">
                            <Check size={10} className="text-white font-extrabold" />
                          </div>
                        )}
                      </div>
                      <span className={`text-xs font-bold leading-snug ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                        {prod.name.replace('Premium ', '').replace('Elite ', '').replace('Minimalist ', '')}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className={`mt-3.5 text-[11px] leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                <strong>Product Info:</strong> {selectedProduct.description}
              </p>
            </div>

            {/* Step 2: Bespoke Dimensions Calculator */}
            <div className={`p-6 rounded-2xl border transition-all duration-300 ${
              isDarkMode ? 'bg-slate-900/60 border-slate-800/80' : 'bg-white border-slate-200'
            }`}>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center space-x-2.5">
                  <div className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center font-mono text-xs font-bold border border-blue-500/20">
                    02
                  </div>
                  <h3 className="font-display font-bold text-base uppercase tracking-wider">Step 2: Enter Measurements (Meters)</h3>
                </div>
                <div className="text-[10px] font-mono bg-blue-500/10 text-blue-500 px-2 py-0.5 rounded border border-blue-500/20 font-bold uppercase">
                  SABS Sizes
                </div>
              </div>

              <div className="space-y-6">
                {/* WIDTH SLIDER */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-450">Width</span>
                    <span className="font-mono font-bold text-blue-500 underline text-sm">
                      {state.width.toFixed(2)}m
                    </span>
                  </div>
                  <input
                    type="range"
                    min={selectedProduct.minWidth}
                    max={selectedProduct.maxWidth}
                    step="0.05"
                    value={state.width}
                    onChange={(e) => setState(prev => ({ ...prev, width: parseFloat(e.target.value) }))}
                    className="w-full h-1.5 bg-blue-500/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-slate-500">
                    <span>Min width: {selectedProduct.minWidth}m</span>
                    <span>Max recommended: {selectedProduct.maxWidth}m</span>
                  </div>
                </div>

                {/* HEIGHT SLIDER */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-450">Height</span>
                    <span className="font-mono font-bold text-blue-500 underline text-sm">
                      {state.height.toFixed(2)}m
                    </span>
                  </div>
                  <input
                    type="range"
                    min={selectedProduct.minHeight}
                    max={selectedProduct.maxHeight}
                    step="0.05"
                    value={state.height}
                    onChange={(e) => setState(prev => ({ ...prev, height: parseFloat(e.target.value) }))}
                    className="w-full h-1.5 bg-blue-500/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-slate-500">
                    <span>Min height: {selectedProduct.minHeight}m</span>
                    <span>Max recommended: {selectedProduct.maxHeight}m</span>
                  </div>
                </div>

                {/* Total Area Preview Box */}
                <div className={`p-3 rounded-lg flex items-center justify-between border ${
                  isDarkMode ? 'bg-[#0a0f1d] border-slate-800' : 'bg-slate-100 border-slate-200'
                }`}>
                  <span className="text-xs font-semibold text-slate-500">Total Frame Area (Square Meters):</span>
                  <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
                    {state.width.toFixed(2)}m × {state.height.toFixed(2)}m = <strong className="text-blue-500 font-extrabold">{(state.width * state.height).toFixed(2)}m²</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Step 3: Material Options (Profiles & Glass Cores) */}
            <div className="grid sm:grid-cols-2 gap-6">
              
              {/* Profile colors */}
              <div className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                isDarkMode ? 'bg-slate-900/60 border-slate-800/80' : 'bg-white border-slate-200'
              }`}>
                <div>
                  <div className="flex items-center space-x-2.5 mb-4">
                    <div className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center font-mono text-xs font-bold border border-blue-500/20">
                      03
                    </div>
                    <h3 className="font-display font-bold text-xs uppercase tracking-wider">Step 3: Frame Colour Finish</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {PROFILE_OPTIONS.map((opt) => {
                      const isSelected = state.profileColor === opt.id;
                      return (
                        <button
                          key={opt.id}
                          onClick={() => setState(prev => ({ ...prev, profileColor: opt.id }))}
                          className={`p-2 rounded-lg border text-left flex items-center space-x-2 transition-all cursor-pointer ${
                            isSelected 
                              ? 'border-blue-500 bg-blue-500/5' 
                              : isDarkMode ? 'border-slate-800 hover:border-slate-750 bg-slate-950/20' : 'border-slate-100 hover:border-slate-200 bg-slate-50'
                          }`}
                        >
                          <div 
                            className="w-3.5 h-3.5 rounded-full border border-slate-400 shrink-0"
                            style={{ backgroundColor: opt.hex }} 
                          />
                          <span className="text-[10px] font-bold tracking-tight text-ellipsis overflow-hidden whitespace-nowrap">
                            {opt.name.replace('Architectural ', '').replace('Lustrous ', '').replace('Classic ', '')}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className={`p-2.5 rounded-lg border text-[10px] leading-relaxed ${
                  isDarkMode ? 'bg-slate-950/30 border-slate-800/80 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500'
                }`}>
                  <strong>{selectedProfile.name}:</strong> {selectedProfile.description} 
                  {selectedProfile.premiumFactor !== 1.0 && (
                    <span className="text-blue-500 font-bold block pt-1">
                      (Premium Multiplier: {selectedProfile.premiumFactor}x)
                    </span>
                  )}
                </div>
              </div>

              {/* Glass Performance Options */}
              <div className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                isDarkMode ? 'bg-slate-900/60 border-slate-800/80' : 'bg-white border-slate-200'
              }`}>
                <div>
                  <div className="flex items-center space-x-2.5 mb-4">
                    <div className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center font-mono text-xs font-bold border border-blue-500/20">
                      04
                    </div>
                    <h3 className="font-display font-bold text-xs uppercase tracking-wider">Step 4: Choose Glass Type</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {GLASS_OPTIONS.map((g) => {
                      const isSelected = state.glassType === g.id;
                      return (
                        <button
                          key={g.id}
                          onClick={() => setState(prev => ({ ...prev, glassType: g.id }))}
                          className={`p-2 rounded-lg border text-left flex items-center justify-between transition-all cursor-pointer ${
                            isSelected 
                              ? 'border-blue-500 bg-blue-500/5' 
                              : isDarkMode ? 'border-slate-800 hover:border-slate-750 bg-slate-950/20' : 'border-slate-100 hover:border-slate-200 bg-slate-50'
                          }`}
                        >
                          <span className="text-[10px] font-bold tracking-tight text-ellipsis overflow-hidden lg:whitespace-nowrap">
                            {g.name.replace(' SABS approved safety-laminated clear glass.', '').replace(' Glass', '')}
                          </span>
                          {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className={`p-2.5 rounded-lg border text-[10px] leading-relaxed ${
                  isDarkMode ? 'bg-slate-950/30 border-slate-800/80 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500'
                }`}>
                  <strong>{selectedGlass.name}:</strong> {selectedGlass.description}
                  <span className="text-blue-500 font-bold block pt-1">
                    (Cost: R {selectedGlass.pricePerSqm}/m²)
                  </span>
                </div>
              </div>

            </div>

            {/* Step 4: Installation & Demolition Switches */}
            <div className={`p-6 rounded-2xl border transition-all duration-300 ${
              isDarkMode ? 'bg-slate-900/60 border-slate-800/80' : 'bg-white border-slate-200'
            }`}>
              <div className="flex items-center space-x-2.5 mb-5">
                <div className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center font-mono text-xs font-bold border border-blue-500/20">
                  05
                </div>
                <h3 className="font-display font-bold text-base uppercase tracking-wider">Step 5: Select Fitting & Prep</h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                
                {/* Installation Toggle */}
                <label className={`p-4 rounded-xl border flex items-start space-x-3 cursor-pointer transition-all ${
                  state.includeInstallation 
                    ? 'border-blue-500 bg-blue-500/5' 
                    : isDarkMode ? 'border-slate-800 hover:border-slate-750 bg-slate-950/10' : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}>
                  <input
                    type="checkbox"
                    checked={state.includeInstallation}
                    onChange={(e) => setState(prev => ({ ...prev, includeInstallation: e.target.checked }))}
                    className="mt-1 mr-1 text-blue-600 rounded select-none accent-blue-500"
                  />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold">Include Professional Installation</span>
                    <span className={`text-[10px] leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Our professional team will deliver, fit, and seal everything beautifully to keep the rain out.
                    </span>
                  </div>
                </label>

                {/* Demolition Toggle */}
                <label className={`p-4 rounded-xl border flex items-start space-x-3 cursor-pointer transition-all ${
                  state.requiresDemolition 
                    ? 'border-blue-500 bg-blue-500/5' 
                    : isDarkMode ? 'border-slate-800 hover:border-slate-755 bg-slate-950/10' : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}>
                  <input
                    type="checkbox"
                    checked={state.requiresDemolition}
                    onChange={(e) => setState(prev => ({ ...prev, requiresDemolition: e.target.checked }))}
                    className="mt-1 mr-1 text-blue-600 rounded select-none accent-blue-500"
                  />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold flex items-center space-x-1">
                      <span>Break Out Old Frames</span>
                    </span>
                    <span className={`text-[10px] leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Tick this if we need to remove your old wood or rusted iron frames before fitting the new ones.
                    </span>
                  </div>
                </label>

              </div>
            </div>

          </div>

          {/* Right Column - Premium Invoice Appraisal Summary */}
          <div className="lg:col-span-5 sticky top-28">
            <div className={`rounded-3xl border shadow-2xl overflow-hidden transition-all duration-300 ${
              isDarkMode 
                ? 'bg-slate-955/90 border-slate-800/90 shadow-[#050510]' 
                : 'bg-white border-slate-300/80'
            }`}>
              
              {/* Appraisal header strip */}
              <div className="bg-gradient-to-r from-blue-700 to-sky-600 p-6 text-white text-center relative overflow-hidden">
                <div className="absolute top-2 left-2 text-[8px] font-mono tracking-widest text-white/40">
                  ESTIMATE REF: MS-{new Date().getFullYear()}
                </div>
                <div className="w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center mx-auto mb-3 border border-white/20">
                  <FileCheck2 size={22} className="animate-pulse" />
                </div>
                <h4 className="font-display font-extrabold text-lg uppercase tracking-wide">
                  Your Estimated Price
                </h4>
                <p className="text-[10px] text-white/80 font-mono tracking-widest mt-1">
                  OFFLINE ESTIMATOR
                </p>
                
                {/* Tech aesthetics overlay */}
                <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-white/10 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-white/10 pointer-events-none" />
              </div>

              {/* Line items invoice breakdown */}
              <div className="p-6 sm:p-8 space-y-5">
                             {/* Dynamic Configuration Metadata Row */}
                <div className={`p-4 rounded-xl border flex flex-col space-y-1.5 ${
                  isDarkMode ? 'bg-[#0a0f1d] border-slate-800/80' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="text-slate-500">Selected Item:</span>
                    <span className="text-blue-500 font-mono focus:outline-none">{selectedProduct.name}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="text-slate-500">Measurements:</span>
                    <span className="font-mono text-slate-700 dark:text-slate-300">{state.width.toFixed(2)}m Wide × {state.height.toFixed(2)}m High ({(state.width * state.height).toFixed(2)}m²)</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="text-slate-500">Colour choice:</span>
                    <span className="text-slate-700 dark:text-slate-300 flex items-center space-x-1">
                      <span className="w-2.5 h-2.5 rounded-full border border-slate-500 inline-block" style={{ backgroundColor: selectedProfile.hex }} />
                      <span>{selectedProfile.name}</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="text-slate-500">Glass choice:</span>
                    <span className="text-slate-700 dark:text-slate-300 font-mono text-[10px]">{selectedGlass.name}</span>
                  </div>
                </div>

                {/* Line Item Pricing List */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-500">Basic Aluminium Frame Cost</span>
                    <span className="font-mono text-slate-705 dark:text-slate-300">
                      R {calculation.baseCost.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>

                  {calculation.profilePremium > 0 && (
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-slate-500">Special Paint Colour Premium</span>
                      <span className="font-mono text-blue-500">
                        + R {calculation.profilePremium.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-500">Safety Glass Option ({(state.width * state.height).toFixed(2)}m²)</span>
                    <span className="font-mono text-slate-705 dark:text-slate-300 animate-fade-in">
                      R {calculation.glassCost.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>

                  {state.includeInstallation && (
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-slate-500 flex items-center space-x-1">
                        <span>Delivery & Installation Work</span>
                      </span>
                      <span className="font-mono text-slate-705 dark:text-slate-300">
                        R {calculation.installationCost.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  )}

                  {state.requiresDemolition && (
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-slate-500 flex items-center space-x-1">
                        <span>Breaking Out Old Wooden/Steel Frames</span>
                      </span>
                      <span className="font-mono text-amber-500">
                        R {calculation.demolitionCost.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  )}

                  <div className="border-t border-dashed border-slate-200 dark:border-slate-800 pt-3 flex items-center justify-between text-xs font-bold text-slate-400 dark:text-slate-500 uppercase">
                    <span>Price Before VAT</span>
                    <span className="font-mono tracking-tight font-extrabold text-slate-800 dark:text-slate-200">
                      R {calculation.subtotal.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>Government VAT (15%)</span>
                    <span className="font-mono">
                      R {calculation.vatAmount.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                {/* Massive Grand Total Display Panel */}
                <div className={`p-4 rounded-2xl border flex flex-col justify-center items-center text-center relative ${
                  isDarkMode ? 'bg-[#0d1527] border-blue-500/20' : 'bg-blue-50 border-blue-100'
                }`}>
                  <span className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-500">
                    Estimated Total Price (VAT Included)
                  </span>
                  
                  <div className="flex items-baseline mt-1 space-x-1">
                    <span className="text-2xl font-bold font-display text-blue-500 mr-0.5">R</span>
                    <span className={`text-3xl sm:text-4xl font-extrabold font-mono tracking-tighter ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      {calculation.total.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                  
                  <p className="text-[9px] text-slate-400 mt-1.5 leading-snug">
                    Includes aluminium frames, SABS certified safety glass, professional fitting service, and VAT.
                  </p>
                </div>

                {/* Logistics Estimates */}
                <div className="flex items-center justify-between text-[11px] font-semibold border-t border-slate-200 dark:border-slate-800 pt-4">
                  <span className="text-slate-500">Estimated Delivery Time</span>
                  <span className="bg-emerald-500/10 text-emerald-500 px-2.5 py-0.5 rounded font-mono font-bold border border-emerald-500/25">
                    {calculation.minEstimatedDays} - {calculation.maxEstimatedDays} WORKING DAYS
                  </span>
                </div>

                {/* Actions: Copy and Book Inspection */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={handleCopyQuote}
                    className={`flex items-center justify-center space-x-1.5 py-3 rounded-xl border text-xs font-extrabold uppercase tracking-wide transition-all cursor-pointer ${
                      copiedInvoice
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-500' 
                        : isDarkMode 
                          ? 'border-slate-800 hover:border-slate-700 bg-slate-950/20 text-slate-300 hover:text-white' 
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {copiedInvoice ? (
                      <>
                        <CheckCircle2 size={13} />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Clipboard size={13} />
                        <span>Copy Estimate</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleApplyToContact}
                    className="flex items-center justify-center space-x-1.5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-wide shadow-lg shadow-blue-500/10 transition-all cursor-pointer"
                  >
                    <span>Book Measurement</span>
                    <ArrowRight size={13} />
                  </button>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
