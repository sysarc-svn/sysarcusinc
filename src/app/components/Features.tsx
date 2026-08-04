import React from 'react';
import { motion } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';

export function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="platform" className="py-24 bg-gray-50/80 dark:bg-[#0a0f1c] relative overflow-hidden transition-colors duration-300">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div 
          className="absolute top-[20%] left-[10%] w-[40vw] h-[40vw] bg-[#165be9]/10 dark:bg-[#165be9]/20 rounded-full blur-[100px] transition-colors duration-300"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-[10%] right-[5%] w-[35vw] h-[35vw] bg-[#0ea5e9]/10 dark:bg-[#0ea5e9]/15 rounded-full blur-[100px] transition-colors duration-300"
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        
        {/* Subtle moving dashed background lines */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03] dark:opacity-[0.05] transition-opacity duration-300" xmlns="http://www.w3.org/2000/svg">
          <pattern id="diagonal-dashed" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <motion.line 
              x1="0" y1="0" x2="0" y2="40" 
              stroke="currentColor" strokeWidth="2" strokeDasharray="4 8"
              className="text-black dark:text-white"
              animate={{ strokeDashoffset: [0, 24] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </pattern>
          <motion.rect width="100%" height="100%" fill="url(#diagonal-dashed)" initial={{ opacity: 0.5 }} animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col gap-16 w-full">
          
          {/* Top Text Section */}
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
            >
              <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight transition-colors duration-300">
                Core Platform Capabilities
              </motion.h2>
            </motion.div>
          </div>
          
          {/* Cards Grid */}
          <div className="relative pt-8 pb-12">
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative z-10"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
            >
              
              {/* Card 1 */}
              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white dark:bg-[#111827] rounded-3xl p-8 shadow-xl shadow-[#165be9]/10 dark:shadow-none border border-gray-100 dark:border-gray-800 relative overflow-hidden group transition-all duration-300 flex flex-col h-full"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 dark:from-blue-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <motion.div 
                  className="relative w-14 h-14 rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-[#165be9] dark:text-[#60a5fa] flex items-center justify-center mb-6 shadow-sm z-10 transition-colors duration-300"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                </motion.div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 relative z-10 transition-colors duration-300">Lending Lifecycle Automation</h3>
                <ul className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed relative z-10 transition-colors duration-300 flex-grow space-y-3">
                  {[
                    "End-to-End Automation Across Borrower Onboarding",
                    "Credit Evaluation",
                    "Approval workflows",
                    "Disbursement",
                    "Servicing & Portfolio Monitoring"
                  ].map((item, idx) => (
                    <motion.li 
                      key={idx}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      variants={{
                        hidden: { opacity: 0, x: -10 },
                        visible: { opacity: 1, x: 0, transition: { delay: 0.1 * idx, duration: 0.4 } }
                      }}
                      whileHover="hover"
                      className="flex items-start gap-2.5 group cursor-default"
                    >
                      <motion.div 
                        variants={{ hover: { scale: 1.25, rotate: -5, y: -1 } }}
                        className="mt-0.5 flex-shrink-0 text-[#165be9] dark:text-[#38bdf8] transition-colors"
                      >
                        <Check size={14} strokeWidth={3} />
                      </motion.div>
                      <span className="leading-snug group-hover:text-gray-900 dark:group-hover:text-gray-200 transition-colors duration-200">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
              
              {/* Card 2 */}
              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white dark:bg-[#111827] rounded-3xl p-8 shadow-xl shadow-[#0ea5e9]/10 dark:shadow-none border border-gray-100 dark:border-gray-800 relative overflow-hidden group transition-all duration-300 flex flex-col h-full"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-sky-50/50 dark:from-sky-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <motion.div 
                  className="relative w-14 h-14 rounded-2xl bg-sky-100 dark:bg-sky-900/30 text-[#0ea5e9] dark:text-[#38bdf8] flex items-center justify-center mb-6 shadow-sm z-10 transition-colors duration-300"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                </motion.div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 relative z-10 transition-colors duration-300">Financial Program Administration</h3>
                <ul className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed relative z-10 transition-colors duration-300 flex-grow space-y-3">
                  {[
                    "Housing Finance",
                    "Community Program Management",
                    "Application intake",
                    "Eligibility Scoring",
                    "Workflows, Subsidy Disbursement & Compliance Monitoring."
                  ].map((item, idx) => (
                    <motion.li 
                      key={idx}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      variants={{
                        hidden: { opacity: 0, x: -10 },
                        visible: { opacity: 1, x: 0, transition: { delay: 0.1 * idx, duration: 0.4 } }
                      }}
                      whileHover="hover"
                      className="flex items-start gap-2.5 group cursor-default"
                    >
                      <motion.div 
                        variants={{ hover: { scale: 1.25, rotate: -5, y: -1 } }}
                        className="mt-0.5 flex-shrink-0 text-[#0ea5e9] dark:text-[#38bdf8] transition-colors"
                      >
                        <Check size={14} strokeWidth={3} />
                      </motion.div>
                      <span className="leading-snug group-hover:text-gray-900 dark:group-hover:text-gray-200 transition-colors duration-200">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Card 3 */}
              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white dark:bg-[#111827] rounded-3xl p-8 shadow-xl shadow-indigo-500/10 dark:shadow-none border border-gray-100 dark:border-gray-800 relative overflow-hidden group transition-all duration-300 flex flex-col h-full"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 dark:from-indigo-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <motion.div 
                  className="relative w-14 h-14 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-6 shadow-sm z-10 transition-colors duration-300"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                </motion.div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 relative z-10 transition-colors duration-300">Regulatory Governance</h3>
                <ul className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed relative z-10 transition-colors duration-300 flex-grow space-y-3">
                  {[
                    "Built-in authorization frameworks",
                    "Role based access controls,",
                    "Audit trails",
                    "Policy enforcement designed for regulated financial environments."
                  ].map((item, idx) => (
                    <motion.li 
                      key={idx}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      variants={{
                        hidden: { opacity: 0, x: -10 },
                        visible: { opacity: 1, x: 0, transition: { delay: 0.1 * idx, duration: 0.4 } }
                      }}
                      whileHover="hover"
                      className="flex items-start gap-2.5 group cursor-default"
                    >
                      <motion.div 
                        variants={{ hover: { scale: 1.25, rotate: -5, y: -1 } }}
                        className="mt-0.5 flex-shrink-0 text-indigo-600 dark:text-indigo-400 transition-colors"
                      >
                        <Check size={14} strokeWidth={3} />
                      </motion.div>
                      <span className="leading-snug group-hover:text-gray-900 dark:group-hover:text-gray-200 transition-colors duration-200">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Card 4 */}
              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white dark:bg-[#111827] rounded-3xl p-8 shadow-xl shadow-teal-500/10 dark:shadow-none border border-gray-100 dark:border-gray-800 relative overflow-hidden group transition-all duration-300 flex flex-col h-full"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-teal-50/50 dark:from-teal-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <motion.div 
                  className="relative w-14 h-14 rounded-2xl bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-6 shadow-sm z-10 transition-colors duration-300"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 3 }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                </motion.div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 relative z-10 transition-colors duration-300">Multi-Region Deployments</h3>
                <ul className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed relative z-10 transition-colors duration-300 flex-grow space-y-3">
                  {[
                    "Deployments across the United States, Middle East, South Asia, Latin America, and Africa",
                    "Customized Software Designed to meet local Regulatory, Compliance, and Currency Requirements"
                  ].map((item, idx) => (
                    <motion.li 
                      key={idx}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      variants={{
                        hidden: { opacity: 0, x: -10 },
                        visible: { opacity: 1, x: 0, transition: { delay: 0.1 * idx, duration: 0.4 } }
                      }}
                      whileHover="hover"
                      className="flex items-start gap-2.5 group cursor-default"
                    >
                      <motion.div 
                        variants={{ hover: { scale: 1.25, rotate: -5, y: -1 } }}
                        className="mt-0.5 flex-shrink-0 text-teal-600 dark:text-teal-400 transition-colors"
                      >
                        <Check size={14} strokeWidth={3} />
                      </motion.div>
                      <span className="leading-snug group-hover:text-gray-900 dark:group-hover:text-gray-200 transition-colors duration-200">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
