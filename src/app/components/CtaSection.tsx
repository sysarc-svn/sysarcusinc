import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export function CtaSection() {
  return (
    <section id="contact" className="py-24 bg-white dark:bg-[#060b17] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#0a1224] rounded-[2.5rem] overflow-hidden relative shadow-2xl">
          {/* Decorative background */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#13264d] to-[#0a1224] z-0"></div>
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_top_right,rgba(38,77,157,0.4),transparent_70%)] z-0"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10 p-8 md:p-16">
            
            {/* Left Content */}
            <div className="flex flex-col justify-center">
              <p className="text-[#0ea5e9] text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0ea5e9] animate-pulse"></span>
                Ready to modernize your lending operations?
              </p>
              
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">See SysArc in Action</h2>
              
              <p className="text-blue-100/80 text-lg mb-10 max-w-md leading-relaxed">Speak with the SysArc team to explore how our platforms support lending institutions and financial program administrators.              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  'Tailored to your workflows',
                  'No commitment required',
                  'Live Q&A with product experts'
                ].map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 text-blue-100 font-medium"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#165be9]/50 flex items-center justify-center text-[#0ea5e9] shrink-0">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
            
            {/* Right Form Form */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-[#111827] rounded-3xl p-8 shadow-xl transition-colors duration-300"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 transition-colors duration-300">Request a Demo</h3>
              
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input type="text" placeholder="Full Name" className="w-full bg-gray-50 dark:bg-[#1e293b] border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#165be9]/50 dark:focus:ring-[#60a5fa]/50 focus:border-[#165be9] dark:focus:border-[#60a5fa] text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-300" />
                  </div>
                  <div>
                    <input type="email" placeholder="Work Email" className="w-full bg-gray-50 dark:bg-[#1e293b] border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#165be9]/50 dark:focus:ring-[#60a5fa]/50 focus:border-[#165be9] dark:focus:border-[#60a5fa] text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-300" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input type="text" placeholder="Institution" className="w-full bg-gray-50 dark:bg-[#1e293b] border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#165be9]/50 dark:focus:ring-[#60a5fa]/50 focus:border-[#165be9] dark:focus:border-[#60a5fa] text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-300" />
                  </div>
                  <div>
                    <input type="tel" placeholder="Phone Number" className="w-full bg-gray-50 dark:bg-[#1e293b] border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#165be9]/50 dark:focus:ring-[#60a5fa]/50 focus:border-[#165be9] dark:focus:border-[#60a5fa] text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-300" />
                  </div>
                </div>
                
                <div className="relative">
                  <select className="w-full bg-gray-50 dark:bg-[#1e293b] border border-gray-200 dark:border-gray-700 rounded-xl pl-4 pr-10 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#165be9]/50 dark:focus:ring-[#60a5fa]/50 focus:border-[#165be9] dark:focus:border-[#60a5fa] text-gray-500 dark:text-gray-400 appearance-none transition-all duration-300">
                    <option value="">Type</option>
                    <option value="federal-home-loan-bank">Federal Home Loan Bank</option>
                    <option value="commercial-bank">Commercial Bank</option>
                    <option value="development-finance-institution">Development Finance Institution</option>
                    <option value="alternative-lender">Alternative Lender</option>
                    <option value="other">Other</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-gray-400 dark:text-gray-500">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 15.5L6.5 9.5H17.5L12 15.5Z"/>
                    </svg>
                  </div>
                </div>
                
                <div>
                  <textarea 
                    rows={4} 
                    placeholder="Tell us about your requirements..." 
                    className="w-full bg-gray-50 dark:bg-[#1e293b] border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#165be9]/50 dark:focus:ring-[#60a5fa]/50 focus:border-[#165be9] dark:focus:border-[#60a5fa] text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-300 resize-none"
                  ></textarea>
                </div>
                
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  className="relative overflow-hidden w-full bg-[#165be9] hover:bg-[#1e3d7d] dark:bg-[#3b82f6] dark:hover:bg-[#2563eb] text-white py-3.5 rounded-xl font-bold text-sm transition-colors shadow-lg shadow-[#165be9]/25 dark:shadow-[#3b82f6]/20 mt-2 group border border-transparent dark:border-white/10"
                >
                  <span className="relative z-10 flex justify-center items-center gap-2">
                    Book Demo Slot <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </span>
                  {/* Continuous Shimmer Animation */}
                  <motion.div
                    className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
                    animate={{ x: ['-200%', '300%'] }}
                    transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", repeatDelay: 1 }}
                  />
                </motion.button>
                
                <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-4 transition-colors duration-300">
                  Your information is used only to respond to your enquiry. Not shared with third parties.
                </p>
              </form>
            </motion.div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
