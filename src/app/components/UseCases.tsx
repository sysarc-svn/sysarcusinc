import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, FileSearch, GitMerge, LineChart, Sliders } from 'lucide-react';

export function UseCases() {
  const innovations = [
    {
      text: "AI-assisted data capture and intelligent autofill during loan origination",
      icon: Sparkles,
      color: "text-blue-500 dark:text-blue-400",
      bg: "bg-blue-100 dark:bg-blue-900/30"
    },
    {
      text: "Automated document verification and anomaly detection",
      icon: FileSearch,
      color: "text-indigo-500 dark:text-indigo-400",
      bg: "bg-indigo-100 dark:bg-indigo-900/30"
    },
    {
      text: "Intelligent workflow automation and exception handling",
      icon: GitMerge,
      color: "text-sky-500 dark:text-sky-400",
      bg: "bg-sky-100 dark:bg-sky-900/30"
    },
    {
      text: "Portfolio analytics with early warning signals",
      icon: LineChart,
      color: "text-teal-500 dark:text-teal-400",
      bg: "bg-teal-100 dark:bg-teal-900/30"
    },
    {
      text: "Low-code configuration for rapid deployment of financial programs",
      icon: Sliders,
      color: "text-[#165be9] dark:text-[#60a5fa]",
      bg: "bg-[#165be9]/10 dark:bg-[#165be9]/20"
    }
  ];

  return (
    <section className="py-24 bg-gray-50/50 dark:bg-[#0a0f1c] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Title & Description */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800/50 text-[#165be9] dark:text-[#60a5fa] text-xs font-bold uppercase tracking-wider mb-6 shadow-sm transition-colors duration-300">
              <Sparkles size={14} className="text-[#165be9] dark:text-[#60a5fa]" />
              Intelligent Automation
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight tracking-tight transition-colors duration-300">
              Platform Innovation
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed transition-colors duration-300">
              SysArc platforms continue to evolve with intelligent automation designed to improve operational efficiency while maintaining governance controls.
            </p>
          </motion.div>

          {/* Right Side: Key areas list */}
          <div className="relative">
            {/* Subtle background line connector */}
            <div className="absolute left-8 top-10 bottom-10 w-0.5 bg-gradient-to-b from-blue-100 via-indigo-100 to-transparent dark:from-blue-900/30 dark:via-indigo-900/30 hidden sm:block z-0" />
            
            <div className="space-y-6 relative z-10">
              {innovations.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-5 p-4 rounded-2xl hover:bg-white dark:hover:bg-[#111827] border border-transparent hover:border-gray-100 dark:hover:border-gray-800 hover:shadow-lg hover:shadow-blue-900/5 dark:hover:shadow-none transition-all duration-300 group cursor-default"
                >
                  <div className={`w-14 h-14 shrink-0 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                    <item.icon size={24} />
                  </div>
                  <p className="text-base font-semibold text-gray-800 dark:text-gray-200 leading-snug transition-colors duration-300">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
