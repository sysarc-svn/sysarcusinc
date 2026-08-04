import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUp,
  Mail,
  Phone,
  MapPin,
  Globe,
  Linkedin,
  Twitter,
  Facebook,
  MessageCircle,
  Bot,
  X,
  Send,
} from "lucide-react";

// Custom Minimal Particle Network for Footer
const FooterParticleNetwork = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
    }[] = [];
    const connectionDistance = 140;

    // Lighter, more subtle/pastel colors to make the background animation visually lighter
    const colors = ["#93c5fd", "#bfdbfe", "#7dd3fc", "#bae6fd"];

    const initParticles = () => {
      particles = [];
      const rect = canvas.getBoundingClientRect();
      const count = Math.min(
        Math.max(
          Math.floor((rect.width * rect.height) / 10000),
          50,
        ),
        120,
      );

      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * rect.width,
          y: Math.random() * rect.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() * 2 + 1.5,
          color:
            colors[Math.floor(Math.random() * colors.length)],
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

    window.addEventListener("resize", resize);
    resize();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        let p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        // Smooth wall bounce
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Draw node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        // Reduced opacity to make them lighter/softer
        ctx.globalAlpha = 0.5;
        ctx.fill();

        // Connect nodes
        for (let j = i + 1; j < particles.length; j++) {
          let p2 = particles[j];
          let dx = p.x - p2.x;
          let dy = p.y - p2.y;
          let dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            // Opacity fades gracefully, kept subtle
            let opacity = 1 - dist / connectionDistance;
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = opacity * 0.25;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Mask to fade out top edge smoothly into the section above */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-transparent to-transparent dark:from-[#060b17] z-10 h-24"></div>
      <canvas
        ref={canvasRef}
        className="w-full h-full opacity-80 mix-blend-screen"
      />
    </div>
  );
};

export function Footer() {
  const [isVisible, setIsVisible] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Monitor scroll position to toggle the Scroll-to-Top button
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () =>
      window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer id="footer" className="relative bg-gray-50 dark:bg-[#060b17] pt-20 pb-8 border-t border-gray-100 dark:border-gray-800 overflow-hidden transition-colors duration-300">
      {/* Background Animated Particle Network */}
      

      {/* Subtle pulsing gradient orb - Lighter color profile */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        <motion.div
          className="w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(186,230,253,0.15)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.08)_0%,transparent_70%)] blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.6, 0.9, 0.6],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-16 mb-20">
          {/* Brand Col */}
          <div className="col-span-1 md:col-span-2 lg:col-span-4 lg:pr-4">
            <h3 className="font-bold text-2xl tracking-tight text-gray-900 dark:text-white mb-6 transition-colors duration-300">
              SysArc US Inc
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 leading-relaxed transition-colors duration-300 font-medium">
              Enterprise platforms for digital lending
              automation and financial program management - 
              deployed across the United States, Middle East,
              South Asia, Latin America, and Africa. SysArc US
              Inc is a part of&nbsp;&nbsp;CSI Company.
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-8 leading-relaxed italic transition-colors duration-300">
              Platforms developed by SysArc Infomatix Pvt Ltd, a
              specialist financial technology company with a
              strong track record across multiple markets and
              regulatory environments.
            </p>

            {/* Social Media Links */}
            <div className="flex items-center gap-4 mt-auto">
              <a
                href="https://www.linkedin.com/company/sysarc-us-inc/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-[#165be9] dark:hover:text-white hover:border-[#165be9] dark:hover:border-gray-600 shadow-sm transition-all duration-300 hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://twitter.com/SysArcInfomatix"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-[#165be9] dark:hover:text-white hover:border-[#165be9] dark:hover:border-gray-600 shadow-sm transition-all duration-300 hover:-translate-y-1"
                aria-label="Twitter"
              >
                <Twitter size={18} fill="currentColor" />
              </a>
              <a
                href="https://www.facebook.com/SysArcInfomatix"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-[#165be9] dark:hover:text-white hover:border-[#165be9] dark:hover:border-gray-600 shadow-sm transition-all duration-300 hover:-translate-y-1"
                aria-label="Facebook"
              >
                <Facebook size={18} fill="currentColor" />
              </a>
            </div>
          </div>

          {/* Links: Products */}
          <div className="col-span-1 lg:col-span-3 lg:pl-8">
            <h4 className="font-bold text-gray-900 dark:text-white mb-6 text-xs uppercase tracking-wider transition-colors duration-300">
              PRODUCTS
            </h4>
            <ul className="space-y-4 text-sm text-gray-500 dark:text-gray-400 font-medium">
              <li>
                <a
                  href="#products"
                  className="hover:text-[#165be9] dark:hover:text-white transition-colors"
                >
                  Loan Origination System
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="hover:text-[#165be9] dark:hover:text-white transition-colors"
                >
                  LAPS - AHP Set-Aside
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="hover:text-[#165be9] dark:hover:text-white transition-colors"
                >
                  LAPSplus - Competitive
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="hover:text-[#165be9] dark:hover:text-white transition-colors"
                >
                  Merchant Cash Advance
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-[#165be9] dark:hover:text-white transition-colors"
                >
                  Digital Lending Platform
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="hover:text-[#165be9] dark:hover:text-white transition-colors"
                >
                  CIP & ELEVATE
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="hover:text-[#165be9] dark:hover:text-white transition-colors"
                >
                  Mobility Module
                </a>
              </li>
            </ul>
          </div>

          {/* Links: Markets */}
          <div className="col-span-1 lg:col-span-2">
            <h4 className="font-bold text-gray-900 dark:text-white mb-6 text-xs uppercase tracking-wider transition-colors duration-300">
              COMPANY
            </h4>
            <ul className="space-y-4 text-sm text-gray-500 dark:text-gray-400 font-medium">
              <li>
                <a
                  href="#why-sysarc"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('why-sysarc')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-[#165be9] dark:hover:text-white transition-colors"
                >
                  About SysArc
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-[#165be9] dark:hover:text-white transition-colors"
                >
                  Results
                </a>
              </li>
              <li>
                <a
                  href="#footer"
                  className="hover:text-[#165be9] dark:hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-[#165be9] dark:hover:text-white transition-colors"
                >
                  Request a Demo
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-[#165be9] dark:hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3">
            <h4 className="font-bold text-gray-900 dark:text-white mb-6 text-xs uppercase tracking-wider transition-colors duration-300">
              CONTACT
            </h4>
            <div className="space-y-5">
              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 font-medium transition-colors duration-300 group cursor-pointer hover:text-[#165be9] dark:hover:text-white">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 flex items-center justify-center group-hover:border-[#165be9] dark:group-hover:border-gray-600 transition-colors duration-300 shadow-sm">
                  <Mail
                    size={16}
                    className="text-gray-500 dark:text-gray-400 group-hover:text-[#165be9] dark:group-hover:text-white transition-colors"
                  />
                </div>
                sales@sysarcinformatix.com
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 font-medium transition-colors duration-300 group cursor-pointer hover:text-[#165be9] dark:hover:text-white">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 flex items-center justify-center group-hover:border-[#165be9] dark:group-hover:border-gray-600 transition-colors duration-300 shadow-sm">
                  <Phone
                    size={16}
                    className="text-gray-500 dark:text-gray-400 group-hover:text-[#165be9] dark:group-hover:text-white transition-colors"
                  />
                </div>
                +1 (678) 779 1718
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 font-medium transition-colors duration-300 group cursor-pointer hover:text-[#165be9] dark:hover:text-white">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 flex items-center justify-center group-hover:border-[#165be9] dark:group-hover:border-gray-600 transition-colors duration-300 shadow-sm">
                  <MapPin
                    size={16}
                    className="text-gray-500 dark:text-gray-400 group-hover:text-[#165be9] dark:group-hover:text-white transition-colors"
                  />
                </div>
                Florida, United States
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 pt-8 border-t border-gray-200/50 dark:border-gray-800/50 transition-colors duration-300 relative">
          <p className="text-xs text-gray-500 dark:text-gray-500 font-medium text-center lg:text-left">
            © 2026 SysArc US Inc. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-6 text-xs text-gray-500 dark:text-gray-500 font-medium">
            <span className="flex items-center gap-1.5">
               US
            </span>
            <span className="flex items-center gap-1.5">
              {" "}
              UAE
            </span>
            <span className="flex items-center gap-1.5">
              {" "}
              India
            </span>
            <span className="flex items-center gap-1.5 text-blue-500 dark:text-blue-400">
              <Globe size={12} />{" "}
              <span className="text-gray-500">LatAm</span>
            </span>
            <span className="flex items-center gap-1.5 text-green-500 dark:text-green-400">
              <Globe size={12} />{" "}
              <span className="text-gray-500">Africa</span>
            </span>
          </div>
        </div>
      </div>

      {/* Global Floating Action Buttons */}
      <AnimatePresence>
        {isVisible && (
          <div className="fixed bottom-8 right-8 flex flex-col gap-3 z-50">
            {/* Chat UI Window */}
            <AnimatePresence>
              {isChatOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute bottom-full right-0 mb-4 w-[350px] h-[450px] bg-white dark:bg-[#0a1224] rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden flex flex-col z-50 origin-bottom-right"
                >
                  {/* Chat Header */}
                  <div className="bg-[#165be9] px-4 py-3 flex items-center justify-between shadow-sm z-10 relative">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                        <Bot size={18} className="text-white" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold text-sm leading-tight">SysArc Assistant</h4>
                        <span className="text-blue-100 text-xs flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span> Online
                        </span>
                      </div>
                    </div>
                    <button 
                      onClick={() => setIsChatOpen(false)}
                      className="text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-colors"
                      aria-label="Close Chat"
                    >
                      <X size={18} />
                    </button>
                  </div>
                  
                  {/* Chat Body */}
                  <div className="flex-1 p-4 overflow-y-auto bg-gray-50/50 dark:bg-[#060b17]/50 flex flex-col gap-4">
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#165be9] shrink-0 flex items-center justify-center mt-1">
                        <Bot size={16} className="text-white" />
                      </div>
                      <div className="bg-white dark:bg-[#111827] border border-gray-100 dark:border-gray-800 p-3 rounded-2xl rounded-tl-sm text-sm text-gray-700 dark:text-gray-300 shadow-sm">
                        Hi there! 👋 I'm the SysArc AI assistant. How can I help you modernize your lending operations today?
                      </div>
                    </div>
                  </div>
                  
                  {/* Chat Footer */}
                  <div className="p-3 bg-white dark:bg-[#0a1224] border-t border-gray-100 dark:border-gray-800">
                    <form className="relative flex items-center" onSubmit={(e) => e.preventDefault()}>
                      <input 
                        type="text" 
                        placeholder="Type your message..." 
                        className="w-full bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-full pl-4 pr-12 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#165be9]/50 focus:border-[#165be9] dark:focus:border-[#38bdf8] text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-300"
                      />
                      <button 
                        type="submit"
                        className="absolute right-1.5 w-8 h-8 rounded-full bg-[#165be9] text-white flex items-center justify-center hover:bg-[#1e3d7d] dark:bg-[#3b82f6] dark:hover:bg-[#2563eb] transition-colors"
                        aria-label="Send Message"
                      >
                        <Send size={14} className="-ml-0.5" />
                      </button>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Chatbot Button */}
            <motion.button
              onClick={() => setIsChatOpen(!isChatOpen)}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{
                duration: 0.3,
                delay: 0.1,
                ease: "easeOut",
              }}
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.9 }}
              className="relative w-14 h-14 rounded-full bg-[#165be9] hover:bg-[#1e3d7d] shadow-xl shadow-[#165be9]/30 flex items-center justify-center text-white transition-colors duration-300 group overflow-hidden"
              aria-label="AI Assistant"
            >
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
              <Bot size={24} className="relative z-10" />
            </motion.button>

            {/* WhatsApp Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{
                duration: 0.3,
                delay: 0.05,
                ease: "easeOut",
              }}
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.9 }}
              className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#128C7E] shadow-xl shadow-[#25D366]/30 flex items-center justify-center text-white transition-colors duration-300 group overflow-hidden"
              aria-label="Contact on WhatsApp"
            >
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
              <MessageCircle
                size={24}
                className="relative z-10"
              />
            </motion.button>

            {/* Scroll-to-Top Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.9 }}
              className="relative w-14 h-14 rounded-full bg-[#264d9d] hover:bg-[#1e3d7d] dark:bg-[#3b82f6] dark:hover:bg-[#2563eb] shadow-xl shadow-[#264d9d]/30 dark:shadow-[#3b82f6]/30 flex items-center justify-center text-white transition-colors duration-300 group overflow-hidden"
              aria-label="Scroll to top"
            >
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
              <ArrowUp
                size={24}
                strokeWidth={2.5}
                className="group-hover:-translate-y-1 transition-transform duration-300 relative z-10"
              />
            </motion.button>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}