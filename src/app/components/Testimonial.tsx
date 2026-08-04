import React from 'react';
import { motion } from 'motion/react';
import { Globe, FileText, Shield, Quote } from 'lucide-react';

export function Testimonial() {
  const cards = [
    {
      heading: "Digital Lending — South Asia",
      subHeading: "96% Digital Processing",
      content: "Retail, MSME, and enterprise loan applications processed fully digitally through the SysArc lending platform at a major financial institution.",
      icon: Globe
    },
    {
      heading: "Grant Administration — United States",
      subHeading: "Weeks → Hours",
      content: "Grant processing time reduced from weeks to hours at a US housing finance agency administering programs across member commercial banks.",
      icon: FileText
    },
    {
      heading: "Credit Governance — Middle East",
      subHeading: "Faster Loan Turnaround",
      content: "Financial institutions have achieved faster credit processing alongside stronger governance, audit trail completeness, and operational transparency.",
      icon: Shield
    }
  ];

  return (
    <section className="py-24 bg-gray-50/50 dark:bg-[#060b17] border-t border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <p className="text-[#165be9] dark:text-[#60a5fa] text-sm font-bold uppercase tracking-widest mb-3 transition-colors duration-300">Customer Success Story</p>
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight transition-colors duration-300">Results From Live Deployments</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, idx) => {
            const [role, region] = card.heading.split(' — ');
            
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.5, ease: "easeOut" }}
                className="bg-white dark:bg-[#111827] rounded-3xl p-8 md:p-10 border border-gray-200/60 dark:border-gray-800 relative group hover:shadow-2xl hover:shadow-[#165be9]/10 dark:hover:shadow-none transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Decorative Quote Icon Background */}
                <motion.div 
                  className="absolute -top-4 -right-4 text-[#165be9]/[0.02] dark:text-[#60a5fa]/[0.02] group-hover:text-[#165be9]/[0.05] dark:group-hover:text-[#60a5fa]/[0.05] transition-colors duration-500"
                  animate={{ y: [0, -8, 0], rotate: [0, -3, 0] }}
                  transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: idx * 0.3 }}
                >
                  <Quote size={120} className="fill-current transform rotate-180 group-hover:scale-110 group-hover:-translate-x-2 transition-transform duration-500" />
                </motion.div>

                <div className="relative z-10 flex-grow flex flex-col">
                  {/* Testimonial Headline */}
                  <h3 className="text-2xl font-black text-gray-900 dark:text-white leading-tight mb-6 transition-colors duration-300">
                    "{card.subHeading}"
                  </h3>
                  
                  {/* Testimonial Body */}
                  <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed font-medium flex-grow mb-8 transition-colors duration-300">
                    {card.content}
                  </p>
                </div>

                {/* Author / Institution Info */}
                <div className="mt-auto relative z-10 flex items-center gap-4 border-t border-gray-100 dark:border-gray-800 pt-6 transition-colors duration-300">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#165be9]/10 dark:bg-[#60a5fa]/10 text-[#165be9] dark:text-[#60a5fa] flex items-center justify-center transition-colors duration-300">
                    <card.icon size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider transition-colors duration-300">
                      {role}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}
