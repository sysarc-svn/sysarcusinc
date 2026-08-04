import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, animate, useInView } from 'motion/react';

const AnimatedMetric = ({ value, decimals = 0, prefix = "", suffix = "" }: { value: number, decimals?: number, prefix?: string, suffix?: string }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (inView) {
      const controls = animate(0, value, {
        duration: 2.5,
        ease: "easeOut",
        onUpdate: (v) => {
          setDisplayValue(v.toFixed(decimals));
        }
      });
      return () => controls.stop();
    }
  }, [inView, value, decimals]);

  return <span ref={ref}>{prefix}{displayValue}{suffix}</span>;
};

export function Capabilities() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Parallax background effect
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden bg-[#0a1224] transition-colors duration-300">
      {/* Parallax Background Gradient */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0 opacity-50 pointer-events-none"
      >
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-[#165be9]/40 via-[#1e3d7d]/20 to-transparent rounded-full blur-[100px] transform translate-x-1/3 -translate-y-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-[#4a75c9]/40 via-transparent to-transparent rounded-full blur-[80px] transform -translate-x-1/4 translate-y-1/4"></div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        
        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-5xl mx-auto mb-16"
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
              Proven Impact
            </p>
            <motion.div 
              initial={{ width: 0, opacity: 0 }}
              whileInView={{ width: 32, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-[2px] bg-[#0ea5e9] dark:bg-[#38bdf8]"
            />
          </div>
          
          <h2 className="font-bold text-white tracking-tight leading-tight text-[48px] mx-[0px] mt-[0px] mb-[0px]">
            Delivering measurable <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0ea5e9] to-[#38bdf8]">
              results at scale
            </span>
          </h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-2xl w-full"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100 py-8 px-6">
            <div className="flex flex-col items-center justify-center text-center px-4 py-4 md:py-0">
              <h3 className="text-4xl md:text-[48px] font-extrabold text-[#0a1224] mb-1.5 leading-tight"><AnimatedMetric value={96} suffix="%" /></h3>
              <p className="font-bold text-[#0a1224] text-[18px] mb-1">Decision Accuracy</p>
              <p className="text-gray-500 text-[14px]">Across 12K+ applications</p>
            </div>
            
            <div className="flex flex-col items-center justify-center text-center px-4 py-4 md:py-0">
              <h3 className="text-4xl md:text-[48px] font-extrabold text-[#0a1224] mb-1.5 leading-tight"><AnimatedMetric value={4.2} decimals={1} suffix=" Days" /></h3>
              <p className="font-bold text-[#0a1224] text-[18px] mb-1">Average TAT</p>
              <p className="text-[#165be9] font-semibold text-[14px]">↓ 32% vs. manual</p>
            </div>
            
            <div className="flex flex-col items-center justify-center text-center px-4 py-4 md:py-0">
              <h3 className="text-4xl md:text-[48px] font-extrabold text-[#0a1224] mb-1.5 leading-tight"><AnimatedMetric value={60} suffix="%" /></h3>
              <p className="font-bold text-[#0a1224] text-[18px] mb-1">Faster Disbursements</p>
              <p className="text-gray-500 text-[14px]">With automated workflows</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
