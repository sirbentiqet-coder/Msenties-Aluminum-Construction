import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CLIENT_REVIEWS } from '../mockData';
import { Review } from '../types';
import { Quote, Star, CheckCircle, ShieldAlert, Award, StarHalf, PlusCircle, Plus, PenTool } from 'lucide-react';

interface FeedbackProps {
  isDarkMode: boolean;
}

export default function Feedback({ isDarkMode }: FeedbackProps) {
  const [reviews, setReviews] = useState<Review[]>(CLIENT_REVIEWS);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');

  // Submit new review dynamically to state
  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newComment) return;

    const r: Review = {
      id: `rev-${Date.now()}`,
      author: newAuthor,
      role: newRole || 'Property Owner',
      rating: newRating,
      date: new Date().toISOString().split('T')[0],
      comment: newComment,
      verified: true
    };

    setReviews([r, ...reviews]);
    setNewAuthor('');
    setNewRole('');
    setNewRating(5);
    setNewComment('');
    setShowAddForm(false);
  };

  return (
    <section id="reviews" className={`py-24 relative overflow-hidden transition-colors duration-500 border-b ${
      isDarkMode ? 'bg-[#0f172a] text-white border-slate-805/85' : 'bg-slate-50 text-slate-800 border-slate-200'
    }`}>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Modular Grid split - SABS Standards vs Reviews Board */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Panel: Verification Quality & Industrial Standards */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 font-mono">
                <Award size={11} />
                <span>Structural Grading Certification</span>
              </div>
              
              <h2 className="text-3xl font-display font-black tracking-tight leading-snug">
                SABS Certified Raw <br />
                Material Integrity
              </h2>
              
              <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-slate-450' : 'text-slate-650'}`}>
                All physical extrudates processed inside Msenties shop are verified to conform strictly to SANS-10137 configuration rules for safe structural framing.
              </p>
            </div>

            {/* Quality Standard Badges list */}
            <div className="space-y-3 font-sans pt-2">
              <div className={`p-4 rounded-xl border flex items-start space-x-3.5 ${
                isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-205'
              }`}>
                <CheckCircle className="text-emerald-500 shrink-0 mt-0.5" size={17} />
                <div className="space-y-0.5">
                  <div className="text-xs font-bold font-mono uppercase tracking-wide">60-Micron Architectural Coating</div>
                  <div className={`text-[10px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    High durability powder-coated layer that is salt and ultraviolet resilient. No localized peeling under continuous marine coastal spray.
                  </div>
                </div>
              </div>

              <div className={`p-4 rounded-xl border flex items-start space-x-3.5 ${
                isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-205'
              }`}>
                <CheckCircle className="text-emerald-500 shrink-0 mt-0.5" size={17} />
                <div className="space-y-0.5">
                  <div className="text-xs font-bold font-mono uppercase tracking-wide">Heavy Rain & Wind Shearing Grade</div>
                  <div className={`text-[10px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Profiles built to withstand 2400 Pascals lateral structural loading on high-rise Clifton residential elevations. Conforms with Part N of SABS building rules.
                  </div>
                </div>
              </div>

              <div className={`p-4 rounded-xl border flex items-start space-x-3.5 ${
                isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-205'
              }`}>
                <CheckCircle className="text-emerald-500 shrink-0 mt-0.5" size={17} />
                <div className="space-y-0.5">
                  <div className="text-xs font-bold font-mono uppercase tracking-wide">EPDM Double-lipped Compression Beads</div>
                  <div className={`text-[10px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Synthetic rubber seals which prevent localized convection leaks and rot. Windows lock perfectly airtight.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Client Reviews Board List */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Reviews Board Header with Review add Trigger */}
            <div className="flex items-center justify-between pb-4 border-b border-dashed border-slate-250 dark:border-slate-800">
              <div className="space-y-1">
                <h3 className="text-lg font-display font-extrabold tracking-tight">Verifiable Client Appraisal Logs</h3>
                <p className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Real reviews and feedback written by contractors and architectural professionals.
                </p>
              </div>

              <motion.button
                onClick={() => setShowAddForm(!showAddForm)}
                className="flex items-center space-x-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-extrabold tracking-wide uppercase transition-colors shrink-0 cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Plus size={13} />
                <span>Submit Review</span>
              </motion.button>
            </div>

            {/* Add Review Panel Form */}
            <AnimatePresence>
              {showAddForm && (
                <motion.form
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  onSubmit={handleSubmitReview}
                  className={`p-6 rounded-2xl border space-y-4 overflow-hidden ${
                    isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                  } shadow-xl`}
                >
                  <h4 className="text-xs font-mono font-bold tracking-widest text-blue-500 uppercase flex items-center space-x-1">
                    <PenTool size={11} />
                    <span>Write appraisal commentary</span>
                  </h4>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase block">Full Name</label>
                      <input
                        type="text"
                        required
                        value={newAuthor}
                        onChange={(e) => setNewAuthor(e.target.value)}
                        placeholder="John Sithole"
                        className={`w-full text-xs font-medium px-3.5 py-2.5 rounded-md border focus:outline-none focus:border-blue-500 ${
                          isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase block">Contractor Title / Role</label>
                      <input
                        type="text"
                        value={newRole}
                        onChange={(e) => setNewRole(e.target.value)}
                        placeholder="e.g. Principal Contractor"
                        className={`w-full text-xs font-medium px-3.5 py-2.5 rounded-md border focus:outline-none focus:border-blue-500 ${
                          isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase block">Trust Rating Rating (Stars)</label>
                    <div className="flex items-center space-x-2">
                      {[1, 2, 3, 4, 5].map((st) => (
                        <button
                          type="button"
                          key={st}
                          onClick={() => setNewRating(st)}
                          className="text-amber-400 p-1 cursor-pointer hover:scale-110 transition-transform"
                        >
                          <Star size={18} fill={st <= newRating ? 'currentColor' : 'none'} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase block">Feedback Commentary</label>
                    <textarea
                      required
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      rows={3}
                      placeholder="e.g., Bead lines are incredibly crisp, horizontal alignments checked pristine of laser level calculations."
                      className={`w-full text-xs font-medium px-3.5 py-2.5 rounded-md border focus:outline-none focus:border-blue-500 ${
                        isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs tracking-wider uppercase shadow-md transition-colors"
                  >
                    Post Verifiable Appraisal Statement
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            {/* List block */}
            <div className="space-y-4">
              {reviews.map((rev) => (
                <motion.div
                  key={rev.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`p-6 sm:p-7 rounded-2xl border relative flex flex-col justify-between transition-all duration-300 ${
                    isDarkMode 
                      ? 'bg-slate-900/40 border-slate-805/85 hover:bg-slate-900/70 hover:border-slate-800 shadow-sm' 
                      : 'bg-white border-slate-200 hover:shadow-md'
                  }`}
                >
                  <Quote className="text-slate-200 dark:text-slate-800 absolute top-5 right-5 z-0 animate-pulse pointer-events-none" size={38} />

                  <div className="space-y-3 relative z-10">
                    {/* Stars bar */}
                    <div className="flex items-center space-x-1 text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={11} fill={i < rev.rating ? 'currentColor' : 'none'} className="shrink-0" />
                      ))}
                    </div>

                    {/* Comment text */}
                    <p className={`text-xs italic leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                      "{rev.comment}"
                    </p>
                  </div>

                  {/* Foot metadata */}
                  <div className="flex items-center justify-between pt-4 mt-2 border-t border-slate-200/50 dark:border-slate-800/60 text-[10px] font-sans">
                    <div className="flex items-center space-x-1.5">
                      <span className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{rev.author}</span>
                      <span className="text-slate-400 dark:text-slate-500 font-medium">| {rev.role}</span>
                    </div>

                    <div className="flex items-center space-x-1.5 text-emerald-500 font-mono font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                      <span className="uppercase tracking-widest text-[9px]">Verified Worksite</span>
                    </div>
                  </div>

                </motion.div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
