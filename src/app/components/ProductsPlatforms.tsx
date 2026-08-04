import React from 'react';
import { motion } from 'motion/react';
import { 
  Home, 
  TrendingUp, 
  Users, 
  FileSignature, 
  MonitorSmartphone, 
  Smartphone,
  Store,
  CheckCircle2
} from 'lucide-react';

export function ProductsPlatforms() {
  const housingProducts = [
    {
      title: "LAPS - AHP Set-Aside Program",
      description: "Automation platform for AHP homeownership set-aside programs covering application intake, eligibility validation, approval workflows, subsidy allocation, subsidy disbursement, and regulatory reporting.",
      outcome: "Structured program governance with complete audit trails and reduced manual processing time.",
      icon: Home,
      color: "text-[#264d9d] dark:text-[#60a5fa]",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
      borderColor: "border-blue-100 dark:border-blue-800/50"
    },
    {
      title: "LAPSplus - AHP Competitive Program",
      description: "Automation platform for competitive program cycles with online application submission, automated scoring, eligibility validation, multi-level review, project awarding and post-award compliance monitoring.",
      outcome: "Full visibility and auditability across the entire application lifecycle.",
      icon: TrendingUp,
      color: "text-[#4a75c9] dark:text-[#7dd3fc]",
      bgColor: "bg-sky-50 dark:bg-sky-900/20",
      borderColor: "border-sky-100 dark:border-sky-800/50"
    },
    {
      title: "CIP & ELEVATE - Community Investment",
      description: "Automation for community investment programs including credit application processing, eligibility validation, approvals, advance processing, and reporting for community development initiatives.",
      outcome: "Streamlined program processing with integrated member portals and reporting capabilities.",
      icon: Users,
      color: "text-[#0ea5e9] dark:text-[#38bdf8]",
      bgColor: "bg-cyan-50 dark:bg-cyan-900/20",
      borderColor: "border-cyan-100 dark:border-cyan-800/50"
    }
  ];

  const bankingProducts = [
    {
      title: "Loan Origination System",
      description: "Configurable loan origination platform supporting digital applications, automated underwriting, approval hierarchies, credit policy enforcement, and document management across multiple lending segments.",
      outcome: "Reduced loan origination time and improved policy enforcement.",
      icon: FileSignature,
      color: "text-[#264d9d] dark:text-[#60a5fa]",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
      borderColor: "border-blue-100 dark:border-blue-800/50"
    },
    {
      title: "Merchant Cash Advance",
      description: "End-to-end automation for merchant cash advance operations including merchant onboarding, underwriting, ISO management, repayment tracking, collections, and portfolio monitoring.",
      outcome: "Complete lifecycle management for merchant funding operations.",
      icon: Store,
      color: "text-[#4f46e5] dark:text-[#818cf8]",
      bgColor: "bg-indigo-50 dark:bg-indigo-900/20",
      borderColor: "border-indigo-100 dark:border-indigo-800/50"
    },
    {
      title: "Digital Lending Platform",
      description: "Infrastructure for digital borrower onboarding, multi-channel loan applications, integrated credit evaluation, real-time tracking, and straight-through processing for retail and SME lending.",
      outcome: "End-to-end digital borrower journeys across web and mobile channels.",
      icon: MonitorSmartphone,
      color: "text-[#4a75c9] dark:text-[#7dd3fc]",
      bgColor: "bg-sky-50 dark:bg-sky-900/20",
      borderColor: "border-sky-100 dark:border-sky-800/50"
    },
    {
      title: "Mobility Module",
      description: "Mobile application for field officers supporting borrower onboarding, document capture, eligibility checks, and secure synchronization with the central lending platform.",
      outcome: "Field teams connected directly to the core lending platform, including offline capability.",
      icon: Smartphone,
      color: "text-[#0ea5e9] dark:text-[#38bdf8]",
      bgColor: "bg-cyan-50 dark:bg-cyan-900/20",
      borderColor: "border-cyan-100 dark:border-cyan-800/50"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  const renderProductCard = (product: any, idx: number, category: string) => (
    <motion.div 
      key={`${category}-${idx}`}
      variants={itemVariants}
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-white dark:bg-[#1e293b] rounded-3xl p-8 border-2 border-transparent hover:border-blue-500/30 dark:hover:border-blue-400/30 shadow-xl shadow-blue-900/5 dark:shadow-none transition-all duration-300 flex flex-col h-full group relative overflow-hidden"
    >
      {/* Vibrant top accent line */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#165be9] to-[#0ea5e9] opacity-90 group-hover:opacity-100 transition-opacity" />
      
      {/* Subtle glowing background effect on hover */}
      <div className="absolute -bottom-24 -right-24 w-56 h-56 bg-blue-500/10 dark:bg-blue-400/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all duration-500" />

      <div className={`w-16 h-16 rounded-2xl ${product.bgColor} border-2 ${product.borderColor} flex items-center justify-center mb-6 shadow-sm transition-transform duration-300 group-hover:scale-110 relative z-10`}>
        <product.icon size={32} className={product.color} />
      </div>
      
      <h4 className="text-2xl font-black text-gray-900 dark:text-white mb-4 transition-colors duration-300 relative z-10 leading-tight">
        {product.title}
      </h4>
      
      <p className="text-base text-gray-700 dark:text-gray-300 mb-8 leading-relaxed flex-1 transition-colors duration-300 relative z-10 font-medium">
        {product.description}
      </p>
      
      <div className="bg-blue-50/80 dark:bg-[#0f172a] p-5 rounded-2xl border border-blue-200 dark:border-blue-900/50 mt-auto transition-all duration-300 relative z-10 group-hover:shadow-md group-hover:shadow-blue-500/10 group-hover:bg-blue-100/50 dark:group-hover:bg-[#0f172a]/80">
        <p className="text-xs font-black text-[#165be9] dark:text-[#60a5fa] uppercase tracking-widest mb-2 flex items-center gap-2">
          <CheckCircle2 size={16} strokeWidth={3} /> Business Outcome
        </p>
        <p className="text-sm font-bold text-gray-900 dark:text-gray-100 transition-colors duration-300">
          {product.outcome}
        </p>
      </div>
    </motion.div>
  );

  const orderedProducts = [
    bankingProducts[0], // 1. "Loan Origination System"
    housingProducts[0], // 2. "LAPS - AHP Set-Aside Program"
    housingProducts[1], // 3. "LAPSplus - AHP Competitive Program"
    bankingProducts[1], // 4. "Merchant Cash Advance"
    bankingProducts[2], // 5. "Digital Lending Platform"
    housingProducts[2], // 6. "CIP & ELEVATE - Community Investment"
    bankingProducts[3], // 7. "Mobility Module"
  ];

  return (
    <section id="products" className="py-24 bg-white dark:bg-[#060b17] border-t border-gray-100 dark:border-gray-800 transition-colors duration-300 relative overflow-hidden">
      
      {/* Decorative background blur */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_top_right,rgba(38,77,157,0.03)_0%,transparent_60%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(38,77,157,0.1)_0%,transparent_60%)] pointer-events-none transition-colors duration-300"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-[#264d9d] dark:text-[#60a5fa] text-sm font-bold uppercase tracking-widest mb-3 transition-colors duration-300">Our Solutions</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6 transition-colors duration-300">
            Products & Platforms
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 transition-colors duration-300">
            Comprehensive automation platforms designed specifically for the unique complexities of housing finance, community programs, and banking institutions.
          </p>
        </div>

        {/* Combined Products Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-wrap justify-start gap-8"
        >
          {orderedProducts.map((product, idx) => (
            <div 
              key={`product-${idx}`} 
              className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)]"
            >
              {renderProductCard(product, idx, 'combined')}
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
