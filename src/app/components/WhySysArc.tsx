import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Building2, Shield, Settings, Network, Globe } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function WhySysArc() {
  const features = [
    {
      title: "Domain-Specific Design",
      desc: "Purpose-built platforms for lending operations and financial program management rather than repurposed generic software.",
      icon: Building2,
    },
    {
      title: "Governance by Architecture",
      desc: "Audit trails, authorization controls, and policy enforcement embedded directly within the platform architecture.",
      icon: Shield,
    },
    {
      title: "Configurable Without Rebuilding",
      desc: "Platforms adapt to institutional credit policies and regulatory environments through configuration rather than custom development.",
      icon: Settings,
    },
    {
      title: "Integration-Ready",
      desc: "API-driven architecture enabling integration with core banking systems, credit bureaus, KYC providers, and external data sources.",
      icon: Network,
    },
    {
      title: "Proven Across Multiple Client Types",
      desc: "Active deployments supporting Federal Home Loan Banks in the United States as well as commercial banks and financial institutions across multiple regions.",
      icon: Globe,
    }
  ];

  return (
    <section id="why-sysarc" className="py-24 relative overflow-hidden transition-colors duration-300 bg-[#0a1224]">
      {/* Parallax Background Gradient */}
      <div className="absolute inset-0 z-0 opacity-50 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-[#165be9]/40 via-[#1e3d7d]/20 to-transparent rounded-full blur-[100px] transform translate-x-1/3 -translate-y-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-[#4a75c9]/40 via-transparent to-transparent rounded-full blur-[80px] transform -translate-x-1/4 translate-y-1/4"></div>
      </div>

      {/* About SysArc Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center mb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-5xl mx-auto"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <motion.div 
              initial={{ width: 0, opacity: 0 }}
              whileInView={{ width: 32, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-[2px] bg-[#0ea5e9] dark:bg-[#38bdf8]"
            />
            <p className="text-[#0ea5e9] dark:text-[#38bdf8] text-sm font-bold uppercase tracking-widest transition-colors duration-300">
              About SysArc
            </p>
            <motion.div 
              initial={{ width: 0, opacity: 0 }}
              whileInView={{ width: 32, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-[2px] bg-[#0ea5e9] dark:bg-[#38bdf8]"
            />
          </div>
          
          <h2 className="font-bold text-white tracking-tight leading-tight text-[40px] md:text-[48px] mb-[40px]">
            Delivering Enterprise Platforms for <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0ea5e9] to-[#38bdf8]">
              Digital Lending & Financial Administration
            </span>
          </h2>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
            {/* Content Side 1 with Icons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8 text-blue-200/80 leading-relaxed text-[18px]"
            >
              <div className="flex gap-5">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-12 h-12 rounded-xl bg-[#165be9]/20 flex items-center justify-center text-[#38bdf8] border border-[#165be9]/30 shadow-inner">
                    <Building2 size={24} />
                  </div>
                </div>
                <div>
                  <p>
                    SysArc US Inc delivers enterprise platforms for digital lending automation and financial program administration, serving banks, housing finance agencies, and regulated financial institutions.
                  </p>
                  <p className="mt-4">
                    The platforms support the complete lifecycle - from borrower onboarding and loan origination to disbursement, servicing, and portfolio analytics, as well as grant program administration, compliance monitoring, and audit governance.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Content Side 2 with Icons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-8 text-blue-200/80 leading-relaxed text-[18px]"
            >
              <div className="flex gap-5">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-12 h-12 rounded-xl bg-[#165be9]/20 flex items-center justify-center text-[#38bdf8] border border-[#165be9]/30 shadow-inner">
                    <Globe size={24} />
                  </div>
                </div>
                <div>
                  <p>
                    Deployed across the United States, Middle East, South Asia, Latin America, and Africa, SysArc solutions are built for institutions operating in highly regulated environments that require speed, control, and transparency at scale.
                  </p>
                  <p className="mt-4">
                    SysArc US Inc represents the US market presence of platforms developed by SysArc Infomatix Pvt Ltd, a specialist financial technology company with proven deployments across multiple markets and regulatory frameworks.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="w-full h-[1px] bg-[#165be9]/20 max-w-7xl mx-auto my-24 relative z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-5xl mx-auto"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <motion.div 
              initial={{ width: 0, opacity: 0 }}
              whileInView={{ width: 32, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-[2px] bg-[#0ea5e9] dark:bg-[#38bdf8]"
            />
            <p className="text-[#0ea5e9] dark:text-[#38bdf8] text-sm font-bold uppercase tracking-widest transition-colors duration-300">
              Why SysArc
            </p>
            <motion.div 
              initial={{ width: 0, opacity: 0 }}
              whileInView={{ width: 32, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-[2px] bg-[#0ea5e9] dark:bg-[#38bdf8]"
            />
          </div>
          
          <h2 className="font-bold text-white tracking-tight leading-tight text-[48px] mx-[0px] mt-[0px] mb-[32px]">
            Engineered for trust. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0ea5e9] to-[#38bdf8]">
              Built for modern finance.
            </span>
          </h2>
          
          <p className="text-blue-200/70 leading-relaxed max-w-4xl mx-auto text-[18px]">
            SysArc platforms are designed around the compliance requirements and operational realities of financial institutions and program administrators.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ 
                y: -8, 
                scale: 1.02, 
                boxShadow: "0 20px 40px -10px rgba(22, 91, 233, 0.15)"
              }}
              className={`bg-[#0d172d] hover:bg-[#111d36] border border-[#165be9]/30 hover:border-[#165be9]/60 rounded-3xl p-8 transition-all duration-500 group cursor-pointer relative overflow-hidden text-left ${idx === 4 ? 'lg:col-span-2' : ''}`}
            >
              {/* Subtle glowing hover background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#165be9]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10 w-14 h-14 rounded-2xl bg-[#165be9]/20 flex items-center justify-center text-[#38bdf8] mb-6 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
                <feature.icon size={28} />
              </div>
              <h3 className="relative z-10 text-xl font-bold text-white mb-3 group-hover:text-[#38bdf8] transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="relative z-10 text-blue-200/70 leading-relaxed group-hover:text-blue-200/90 transition-colors duration-300">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
