import { motion } from 'motion/react';
import { 
  PenTool, Layout, Layers, HardHat, Compass, 
  Check, ShieldCheck, Wrench, Building, HelpCircle, ArrowUpRight
} from 'lucide-react';

interface ServicesProps {
  isDarkMode: boolean;
  onExploreEstimatedPrice: () => void;
}

export default function Services({ isDarkMode, onExploreEstimatedPrice }: ServicesProps) {
  const customServices = [
    {
      icon: <Layout className="text-blue-500" size={24} />,
      title: 'Sliding & Folding Stack Doors',
      description: 'Sleek folding doors that stack neatly to one side, opening up your lounge directly to the garden, patio, or braai area.',
      bullets: ['Custom setups available (from 3 to 6 door panes)', 'Weather-proof tracks that fit flush with your floor', 'Strong built-in locks for reliable security'],
      tag: 'Weather Guard'
    },
    {
      icon: <Building className="text-blue-500" size={24} />,
      title: 'Shop & Office Shopfronts',
      description: 'Sturdy aluminium glass entries, reception partitions, and display windows for shops, car dealerships, and office spaces.',
      bullets: ['Thick, high-impact shatterproof safety glass', 'Strong, secure aluminium frame structures', 'Double glazed acoustic options to keep street noise out'],
      tag: 'High Security'
    },
    {
      icon: <Compass className="text-blue-500" size={24} />,
      title: 'Windows & Custom Casements',
      description: 'Durable windows that seal tightly to shut out cold winds, drafts, and heavy winter storms or summer downpours.',
      bullets: ['Top-hung or side-opening custom designer designs', 'Fits perfectly with robust burglar door/guard setups', 'Durable rubber seals that will not dry out or perish'],
      tag: 'Wind & Rain Proof'
    },
    {
      icon: <Layers className="text-blue-500" size={24} />,
      title: 'Glass Balustrades & Pool Railings',
      description: 'Premium safety glass railings for staircases, high balconies, and safe swimming pool closures.',
      bullets: ['Heavy-duty stainless steel base pegs or brackets', 'Sleek floor-ground runner track options', 'High-impact tempered safety glass panes'],
      tag: 'Perfect Views'
    },
    {
      icon: <HardHat className="text-blue-500" size={24} />,
      title: 'Wall Extensions & Brick Breakouts',
      description: 'We break out old brickwork, build concrete lintels, and carry out building changes to fit large new folding doors.',
      bullets: ['Neat brickwork breakout and wall alteration', 'Heavy load-bearing concrete lintels installed safely', 'Rubble removal and clean wall plastering included'],
      tag: 'All-In-One Service'
    },
    {
      icon: <Wrench className="text-blue-500" size={24} />,
      title: 'Rust-Proof Aluminium Gates',
      description: 'Driveway gates, side pedestrian gates, security screens, and custom slatted panels made of pure aluminium.',
      bullets: ['High-quality aluminium alloy that never rusts or rots', 'Fitted with tough outdoor gate locks', 'Choice of durable powder coat finishes (Grey, Bronze, White)'],
      tag: 'Rust-Proof'
    }
  ];

  return (
    <section id="services" className={`py-24 relative overflow-hidden transition-colors duration-500 ${
      isDarkMode ? 'bg-[#0f172a] text-white' : 'bg-slate-50 text-slate-800'
    }`}>
      
      {/* Visual background details */}
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#3b82f6_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Animated header section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-blue-500/10 border border-blue-500/20 text-blue-500 font-mono"
          >
            <ShieldCheck size={11} />
            <span>Guaranteed Quality Work</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Our Everyday Aluminium & Building Services
          </h2>
          
          <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-650'}`}>
            We handle everything from aluminium fabrication to masonry work. We break out old rotten steel/wooden windows, build reliable concrete supports, and install new doors cleanly.
          </p>
        </div>

        {/* Responsive Grid list of capabilities */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {customServices.map((srv, idx) => (
            <motion.div
              key={srv.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 flex flex-col justify-between group ${
                isDarkMode 
                  ? 'bg-slate-900/40 border-slate-805/85 hover:border-slate-700/80 hover:bg-slate-900/80 hover:shadow-2xl hover:shadow-black' 
                  : 'bg-white border-slate-200/80 hover:border-blue-500/35 hover:shadow-xl hover:shadow-slate-100'
              }`}
            >
              <div className="space-y-4">
                {/* Header Row */}
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-colors ${
                    isDarkMode ? 'bg-[#0a0f1d] border-slate-800 group-hover:border-blue-500/20' : 'bg-blue-500/5 border-slate-100 group-hover:border-blue-500/10'
                  }`}>
                    {srv.icon}
                  </div>
                  <span className={`text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded border ${
                    isDarkMode ? 'bg-slate-950/60 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-150 text-slate-500'
                  }`}>
                    {srv.tag}
                  </span>
                </div>

                {/* Capability titles */}
                <div className="space-y-2">
                  <h3 className={`text-lg font-display font-bold group-hover:text-blue-500 transition-colors ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    {srv.title}
                  </h3>
                  <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {srv.description}
                  </p>
                </div>

                {/* Visual bullet specifications matrix */}
                <ul className="space-y-2 pt-3 border-t border-dashed border-slate-200 dark:border-slate-800 text-[11px] font-medium">
                  {srv.bullets.map((b) => (
                    <li key={b} className="flex items-center space-x-2 text-slate-500 dark:text-slate-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action */}
              <div className="pt-6 mt-4">
                <button 
                  onClick={onExploreEstimatedPrice}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold font-mono tracking-wide uppercase transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                    isDarkMode 
                      ? 'bg-slate-950/60 hover:bg-slate-950 hover:text-white text-slate-400 border border-slate-800' 
                      : 'bg-slate-50 hover:bg-blue-600 hover:text-white text-slate-650 border border-slate-150'
                  }`}
                >
                  <span>Check Price Estimate</span>
                  <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
