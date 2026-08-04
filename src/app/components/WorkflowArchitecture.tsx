import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Building2, Landmark, LayoutGrid, ArrowRight } from 'lucide-react';

export function WorkflowArchitecture() {
  const lendingData = {
    title: "Banks & Lending Institutions",
    subtitle: "Complete loan lifecycle - origination through analytics",
    icon: <Building2 size={24} className="text-[#264d9d] dark:text-[#60a5fa]" />,
    color: "blue",
    phases: [
      {
        name: "PHASE I — ORIGINATION",
        items: [
          { title: "Borrower Onboarding", desc: "Digital KYC, identity verification, customer profile creation" },
          { title: "Loan Application", desc: "Multi-channel intake - web, mobile, and field" },
          { title: "Document Collection", desc: "Automated capture, validation, and completeness checks" },
          { title: "Credit Evaluation", desc: "Automated underwriting and configurable decision support" },
        ]
      },
      {
        name: "PHASE II — DECISION, DISBURSEMENT & SERVICING",
        items: [
          { title: "Approval Workflows", desc: "Multi-level authorization with escalation management" },
          { title: "Disbursement", desc: "Automated fund release with complete audit trail" },
          { title: "Loan Servicing", desc: "Repayment, collections, and covenant monitoring" },
          { title: "Portfolio Analytics", desc: "Dashboards, exception reporting, at-risk flagging" },
        ]
      }
    ],
    tags: ["RETAIL", "MSME", "CORPORATE", "HOUSING"]
  };

  const programsData = {
    title: "Housing Finance Agencies",
    subtitle: "Program adminintake through compliance monitoring",
    icon: <Landmark size={24} className="text-[#8b284f] dark:text-[#f43f5e]" />,
    color: "rose",
    phases: [
      {
        name: "PHASE I — APPLICATION & ELIGIBILITY",
        items: [
          { title: "Program Setup", desc: "Configure eligibility rules, scoring criteria, and cycle dates" },
          { title: "Application Intake", desc: "Online portal for member institutions and sponsors" },
          { title: "Eligibility Validation", desc: "Automated rules-based screening with immediate flagging" },
          { title: "Scoring & Ranking", desc: "Automated scoring - transparent and fully auditable" },
        ]
      },
      {
        name: "PHASE II — AWARD, DISBURSEMENT & COMPLIANCE",
        items: [
          { title: "Award Workflows", desc: "Multi-level review and grant authorization - every decision logged" },
          { title: "Subsidy Disbursement", desc: "Fund release tied to compliance checkpoints" },
          { title: "Progress Reporting", desc: "Milestone tracking against award commitments" },
          { title: "Compliance Monitoring", desc: "Long-term post-award regulatory monitoring" },
        ]
      }
    ],
    tags: ["AHP SET-ASIDE", "AHP COMPETITIVE", "CIP"]
  };

  const renderTimeline = (phase: any, colorTheme: 'blue' | 'rose') => {
    const isBlue = colorTheme === 'blue';
    const lineColor = isBlue ? 'border-blue-100 dark:border-blue-900/50' : 'border-rose-100 dark:border-rose-900/50';
    const dotColor = isBlue ? 'border-[#264d9d] dark:border-[#60a5fa]' : 'border-[#8b284f] dark:border-[#f43f5e]';
    const headerColor = isBlue ? 'text-[#264d9d] dark:text-[#60a5fa]' : 'text-[#8b284f] dark:text-[#f43f5e]';

    return (
      <div className="mb-10 last:mb-0">
        <div className="flex items-center gap-4 mb-6">
          <h4 className={`text-xs font-bold tracking-widest uppercase ${headerColor}`}>
            {phase.name}
          </h4>
          <div className={`flex-grow h-px border-t ${lineColor}`}></div>
        </div>
        
        <div className={`relative border-l ${lineColor} ml-2.5 space-y-8`}>
          {phase.items.map((item: any, idx: number) => (
            <div key={idx} className="relative pl-6">
              {/* Dot */}
              <div className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full border-2 bg-white dark:bg-[#060b17] ${dotColor} transition-colors duration-300`}></div>
              
              {/* Content */}
              <div>
                <h5 className="text-sm font-bold text-gray-900 dark:text-white mb-1 transition-colors duration-300">
                  {item.title}
                </h5>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed transition-colors duration-300">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderCard = (data: typeof lendingData, isVisible: boolean) => {
    if (!isVisible) return null;

    const isBlue = data.color === 'blue';
    const cardBorder = isBlue ? 'border-blue-100 dark:border-blue-900/50' : 'border-rose-100 dark:border-rose-900/50';
    const headerBg = isBlue ? 'bg-blue-50/50 dark:bg-blue-900/20' : 'bg-rose-50/50 dark:bg-rose-900/20';
    const iconBg = isBlue ? 'bg-[#0a1224] dark:bg-blue-950' : 'bg-[#8b284f] dark:bg-rose-950';
    const tagBg = isBlue ? 'bg-blue-50 dark:bg-blue-900/30' : 'bg-rose-50 dark:bg-rose-900/30';
    const tagText = isBlue ? 'text-[#264d9d] dark:text-[#60a5fa]' : 'text-[#8b284f] dark:text-[#f43f5e]';
    const linkText = isBlue ? 'text-[#264d9d] dark:text-[#60a5fa]' : 'text-[#8b284f] dark:text-[#f43f5e]';

    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`bg-white dark:bg-[#060b17] rounded-2xl border ${cardBorder} shadow-sm overflow-hidden flex flex-col transition-colors duration-300 h-full`}
      >
        {/* Card Header */}
        <div className={`p-6 md:p-8 border-b ${cardBorder} ${headerBg} transition-colors duration-300`}>
          <div className="flex items-center gap-4 mb-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconBg} shadow-inner`}>
              {data.color === 'blue' ? (
                 <Building2 size={24} className="text-white" />
              ) : (
                 <Landmark size={24} className="text-white" />
              )}
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white transition-colors duration-300">
                {data.title}
              </h3>
            </div>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm pl-16 transition-colors duration-300">
            {data.subtitle}
          </p>
        </div>

        {/* Card Body (Timelines) */}
        <div className="p-6 md:p-8 flex-grow">
          {data.phases.map((phase, idx) => (
            <React.Fragment key={idx}>
              {renderTimeline(phase, data.color as 'blue' | 'rose')}
            </React.Fragment>
          ))}
        </div>

        {/* Card Footer */}
        <div className={`p-6 md:p-8 border-t ${cardBorder} bg-gray-50/30 dark:bg-gray-900/20 flex flex-wrap items-center justify-between gap-4 transition-colors duration-300`}>
          <div className="flex flex-wrap gap-2">
            {data.tags.map((tag, idx) => (
              <span key={idx} className={`px-3 py-1 text-[10px] font-bold tracking-wider rounded-full ${tagBg} ${tagText} transition-colors duration-300`}>
                {tag}
              </span>
            ))}
          </div>
          <button 
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById('products');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className={`inline-flex items-center gap-1 text-sm font-semibold ${linkText} hover:opacity-80 transition-opacity group cursor-pointer`}
          >
            View Products <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <section id="ecosystem" className="py-24 bg-[#fafafa] dark:bg-[#0a0f1c] transition-colors duration-300 relative overflow-hidden">
      {/* Subtle background pattern to mimic the '+' signs in the image */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '40px 40px', color: 'gray' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#8b284f] dark:text-[#f43f5e] uppercase mb-4">
              <span className="w-4 h-4 rounded-full bg-[#8b284f] dark:bg-[#f43f5e] flex items-center justify-center text-white">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              </span>
              Workflow Architecture
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight mb-4 tracking-tight transition-colors duration-300">
              Purpose-built for <br />
              <span className="text-[#264d9d] dark:text-[#60a5fa]">two distinct operations</span>
            </h2>
            <p className="text-lg text-gray-500 dark:text-gray-400 transition-colors duration-300 max-w-xl">
              Each platform is designed around the specific structure of its domain - not a generic tool adapted for finance.
            </p>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            key="lending"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            {renderCard(lendingData, true)}
          </motion.div>
          
          <motion.div
            key="programs"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full"
          >
            {renderCard(programsData, true)}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
