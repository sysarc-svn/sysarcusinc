import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Play, BarChart2, Activity, PieChart, Users, CheckCircle2, Zap, X, ShieldCheck, Sparkles } from 'lucide-react';
import sysarcLogo from 'figma:asset/0493634c8951b8172b0af42141c1d9ca2e6a703f.png';

// Custom Canvas-based Neural Network Background
const NeuralNetworkBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: { x: number; y: number; vx: number; vy: number; radius: number; color: string }[] = [];
    const connectionDistance = 140;
    
    const colors = ['#165be9', '#1e3d7d', '#4a75c9', '#0ea5e9']; 

    let mouse = { x: -1000, y: -1000 };

    const initParticles = () => {
      particles = [];
      const rect = canvas.getBoundingClientRect();
      const count = Math.floor((rect.width * rect.height) / 25000);
      const finalCount = Math.min(Math.max(count, 20), 80);

      for (let i = 0; i < finalCount; i++) {
        particles.push({
          x: Math.random() * rect.width,
          y: Math.random() * rect.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() * 2 + 1.5,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.offsetWidth;
        canvas.height = parent.offsetHeight;
        initParticles();
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    
    resize();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        let p = particles[i];
        
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.4;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          let p2 = particles[j];
          let dx = p.x - p2.x;
          let dy = p.y - p2.y;
          let dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            let opacity = 1 - (dist / connectionDistance);
            ctx.strokeStyle = p.color; 
            ctx.globalAlpha = opacity * 0.2; 
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        let mx = p.x - mouse.x;
        let my = p.y - mouse.y;
        let mDist = Math.sqrt(mx * mx + my * my);
        if (mDist < connectionDistance * 1.3) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          let mOpacity = 1 - (mDist / (connectionDistance * 1.3));
          ctx.strokeStyle = '#165be9';
          ctx.globalAlpha = mOpacity * 0.3;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          
          p.x -= mx * 0.003;
          p.y -= my * 0.003;
        }
      }
      
      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)]">
      <canvas 
        ref={canvasRef} 
        className="w-full h-full opacity-60 dark:opacity-40" 
        style={{ pointerEvents: 'none' }}
      />
    </div>
  );
};

export function Hero() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const yDashboard = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "5%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);

  return (
    <section ref={containerRef} className="pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-white dark:bg-[#060b17] transition-colors duration-300 relative">
      
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(22,91,233,0.06)_0%,transparent_60%)] dark:bg-[radial-gradient(circle_at_center,rgba(22,91,233,0.15)_0%,transparent_60%)] blur-2xl transition-colors duration-300" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(74,117,201,0.06)_0%,transparent_60%)] dark:bg-[radial-gradient(circle_at_center,rgba(74,117,201,0.15)_0%,transparent_60%)] blur-2xl transition-colors duration-300" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text */}
          <motion.div 
            style={{ y: yText, opacity: opacityText }}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50/80 dark:bg-blue-900/30 backdrop-blur-sm border border-blue-100 dark:border-blue-800/50 text-[#165be9] dark:text-[#60a5fa] text-sm font-medium mb-6 shadow-sm transition-colors duration-300">
              <ShieldCheck size={16} className="text-[#165be9] dark:text-[#60a5fa]" />
              Trusted by Leading Global Financial Institutions
            </div>
            
            <h1 className="flex flex-col gap-1 md:gap-2 mb-8 tracking-tighter transition-colors duration-300">
              <span className="text-4xl sm:text-5xl lg:text-[56px] text-[#000000] dark:text-white block font-normal">Modernize Lending Govern with Precision</span>
              
            </h1>
            
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed max-w-xl transition-colors duration-300">Enterprise platforms for digital lending automation and financial program management - serving banks, housing finance agencies, and lending organizations in regulated markets worldwide.</p>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <motion.button 
                onClick={() => {
                  const el = document.getElementById('contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative overflow-hidden bg-[#165be9] hover:bg-[#1e3d7d] text-white px-8 py-3.5 rounded-full font-medium text-base flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#165be9]/25 w-full sm:w-auto group border border-transparent dark:border-[#4a75c9]/30"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Request a Demo <span className="text-xl leading-none group-hover:translate-x-1 transition-transform">&rarr;</span>
                </span>
                <motion.div
                  className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
                  animate={{ x: ['-200%', '300%'] }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", repeatDelay: 1 }}
                />
              </motion.button>
            </div>
          </motion.div>
          
          {/* Right Column: Enhanced Animated Dashboard Mockup */}
          <motion.div 
            style={{ y: yDashboard }}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative lg:ml-auto w-full max-w-lg lg:max-w-none"
          >
            {/* Continuous floating effect for the entire widget cluster */}
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative"
            >
              {/* Decorative glow behind card */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#165be9]/20 to-[#0ea5e9]/20 dark:from-[#165be9]/30 dark:to-[#0ea5e9]/10 rounded-[2.5rem] transform rotate-3 scale-105 filter blur-xl transition-colors duration-300"></div>
              
              {/* Main Dashboard Card */}
              <div className="relative bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-100/50 dark:border-gray-800/80 overflow-hidden flex flex-col md:flex-row h-[450px] transition-colors duration-300 z-10">
                
                {/* Sidebar */}
                <div className="w-full md:w-1/3 bg-gray-50/50 dark:bg-[#0a0f1c]/50 border-r border-gray-100 dark:border-gray-800 p-6 flex flex-col gap-4 transition-colors duration-300">
                  <div className="flex items-center mb-4 transition-colors duration-300">
                    <img src={sysarcLogo} alt="Sysarc" className="h-6 w-auto object-contain dark:brightness-0 dark:invert transition-all duration-300" />
                  </div>
                  
                  <nav className="space-y-2">
                    {[
                      { icon: PieChart, label: "Dashboard", active: true },
                      { icon: Users, label: "Applications", active: false },
                      { icon: Activity, label: "Underwriting", active: false },
                      { icon: BarChart2, label: "Programs", active: false },
                    ].map((item, idx) => (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + idx * 0.1, duration: 0.4 }}
                        className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors duration-300 ${item.active ? 'bg-blue-50 dark:bg-[#1e293b] text-[#165be9] dark:text-white' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#1e293b]/50'}`}
                      >
                        <item.icon size={16} />
                        {item.label}
                      </motion.div>
                    ))}
                  </nav>
                </div>
                
                {/* Main Content Area */}
                <div className="flex-1 p-6 md:p-8 flex flex-col">
                  <div className="flex justify-between items-center mb-8">
                    <motion.h3 
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
                      className="font-bold text-xl text-gray-900 dark:text-white transition-colors duration-300"
                    >
                      Dashboard
                    </motion.h3>
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 }}
                      className="flex items-center gap-3"
                    >
                      <div className="relative w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 transition-colors duration-300">
                        {/* Pulsing notification dot */}
                        <motion.div 
                          animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }} 
                          transition={{ repeat: Infinity, duration: 2 }}
                          className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 z-10"
                        />
                        <div className="w-2 h-2 rounded-full bg-red-500 absolute top-1 right-1 border border-white dark:border-gray-800 transition-colors duration-300 z-20"></div>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-[#165be9] flex items-center justify-center text-white text-xs font-bold shadow-sm">SC</div>
                    </motion.div>
                  </div>
                  
                  {/* Stats Cards */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1, duration: 0.5 }}
                      className="bg-white dark:bg-[#1e293b] p-4 rounded-2xl border border-gray-100 dark:border-gray-700/50 shadow-sm transition-colors duration-300"
                    >
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 transition-colors duration-300">Applications</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white transition-colors duration-300">1,245</p>
                      <p className="text-xs text-green-500 dark:text-emerald-400 flex items-center gap-1 mt-1 transition-colors duration-300">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
                        18.2%
                      </p>
                    </motion.div>
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.1, duration: 0.5 }}
                      className="bg-white dark:bg-[#1e293b] p-4 rounded-2xl border border-gray-100 dark:border-gray-700/50 shadow-sm transition-colors duration-300"
                    >
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 transition-colors duration-300">Avg Turnaround</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white transition-colors duration-300">4.2 days</p>
                      <p className="text-xs text-green-500 dark:text-emerald-400 flex items-center gap-1 mt-1 transition-colors duration-300">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
                        3.2%
                      </p>
                    </motion.div>
                  </div>
                  
                  {/* Pipeline UI Mockup */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3, duration: 0.5 }}
                    className="mt-auto"
                  >
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-6 transition-colors duration-300">Application Pipeline</h4>
                    <div className="relative pt-6">
                      {/* Progress Bar Track */}
                      <div className="absolute top-8 left-4 right-4 h-1 bg-gray-100 dark:bg-gray-700 rounded-full transition-colors duration-300"></div>
                      
                      {/* Animated Active Progress Bar */}
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "65%" }}
                        transition={{ delay: 1.5, duration: 1.5, ease: "easeOut" }}
                        className="absolute top-8 left-4 h-1 bg-gradient-to-r from-[#165be9] to-[#0ea5e9] rounded-full"
                      />
                      
                      {/* Points */}
                      <div className="flex justify-between relative">
                        {[
                          { label: "Submitted", val: "320", active: true },
                          { label: "In Review", val: "210", active: true },
                          { label: "Approved", val: "460", active: true },
                          { label: "Disbursed", val: "235", active: false }
                        ].map((step, idx) => (
                          <motion.div 
                            key={idx} 
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 1.6 + idx * 0.2, type: "spring" }}
                            className="flex flex-col items-center gap-2 relative z-10"
                          >
                            <div className={`w-4 h-4 rounded-full border-2 bg-white dark:bg-[#0f172a] transition-colors duration-300 ${step.active ? 'border-[#4a75c9] dark:border-[#60a5fa]' : 'border-gray-200 dark:border-gray-600'}`}>
                              {/* Pulse effect on current active step */}
                              {idx === 2 && (
                                <motion.div 
                                  animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
                                  transition={{ repeat: Infinity, duration: 2 }}
                                  className="absolute inset-0 bg-[#4a75c9] dark:bg-[#60a5fa] rounded-full"
                                />
                              )}
                            </div>
                            <div className="text-center">
                              <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium transition-colors duration-300">{step.label}</p>
                              <p className="text-xs font-bold text-gray-700 dark:text-gray-300 transition-colors duration-300">{step.val}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                  
                </div>
              </div>

              {/* Floating Widget 1 - Top Right: AI Decision */}
              <motion.div 
                initial={{ opacity: 0, x: 20, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ delay: 2, duration: 0.5, type: "spring", bounce: 0.4 }}
                className="absolute -top-6 -right-4 md:-right-8 bg-white dark:bg-[#1e293b] p-3 rounded-2xl shadow-xl shadow-[#165be9]/10 border border-gray-100 dark:border-gray-700/50 flex items-center gap-3 z-20 pointer-events-none"
              >
                <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 size={16} strokeWidth={3} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider">Auto-Decision</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white leading-tight">Approved in Few Minutes</p>
                </div>
              </motion.div>

              {/* Floating Widget 2 - Bottom Left: Risk Score */}
              <motion.div 
                initial={{ opacity: 0, x: -20, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ delay: 2.2, duration: 0.5, type: "spring", bounce: 0.4 }}
                className="absolute -bottom-6 -left-4 md:-left-8 bg-white dark:bg-[#1e293b] p-3 rounded-2xl shadow-xl shadow-[#165be9]/10 border border-gray-100 dark:border-gray-700/50 flex items-center gap-3 z-20 pointer-events-none"
              >
                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-[#165be9] dark:text-[#60a5fa]">
                  <Zap size={16} strokeWidth={2.5} className="fill-[#165be9]/20 dark:fill-[#60a5fa]/20" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider">AI Risk Engine</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white leading-tight">Score: 98/100</p>
                </div>
              </motion.div>
              
            </motion.div>
          </motion.div>
          
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <div 
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setIsVideoOpen(false)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl aspect-video bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border border-gray-800 z-10 flex flex-col"
            >
              <button 
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 flex items-center justify-center text-white transition-colors backdrop-blur-md border border-white/10"
              >
                <X size={20} />
              </button>
              
              {/* Using a high quality stock video placeholder that looks like a financial dashboard */}
              <video 
                className="w-full h-full object-cover"
                autoPlay 
                controls 
                playsInline
                loop
              >
                <source src="https://assets.mixkit.co/videos/preview/mixkit-financial-trading-dashboard-on-a-monitor-48416-large.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
