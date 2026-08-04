import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Menu, Sun, Moon } from 'lucide-react';
import sysarcLogo from 'figma:asset/0493634c8951b8172b0af42141c1d9ca2e6a703f.png';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Handle dark mode toggle globally
  useEffect(() => {
    // Check initial state
    if (typeof window !== 'undefined') {
      const isDarkMode = document.documentElement.classList.contains('dark');
      setIsDark(isDarkMode);
    }
  }, []);

  const toggleTheme = () => {
    const newDarkState = !isDark;
    setIsDark(newDarkState);
    if (newDarkState) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-[#0a1224]/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <img 
              src={sysarcLogo} 
              alt="Sysarc Logo" 
              className="h-10 w-auto object-contain drop-shadow-sm dark:brightness-0 dark:invert transition-all duration-300" 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {['Platform', 'Ecosystem', 'Products', 'About', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={
                  item === 'Contact' ? '#footer' : 
                  item === 'Products' ? '#products' : 
                  item === 'Ecosystem' ? '#ecosystem' : 
                  item === 'Platform' ? '#platform' : 
                  item === 'About' ? '#why-sysarc' : '#'
                } 
                onClick={(e) => {
                  const targetId = item === 'Contact' ? 'footer' : item === 'About' ? 'why-sysarc' : item.toLowerCase();
                  if (['footer', 'products', 'ecosystem', 'platform', 'why-sysarc'].includes(targetId)) {
                    e.preventDefault();
                    const el = document.getElementById(targetId);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="group relative text-gray-600 dark:text-gray-300 hover:text-[#165be9] dark:hover:text-[#165be9] font-medium text-sm transition-colors duration-300 py-2"
              >
                {item}
                <motion.span 
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-[#165be9] origin-left rounded-full"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Theme Toggle Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300 shadow-inner overflow-hidden relative"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.div
                    key="moon"
                    initial={{ y: -30, opacity: 0, rotate: -90 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: 30, opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="absolute"
                  >
                    <Moon size={18} fill="currentColor" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="sun"
                    initial={{ y: -30, opacity: 0, rotate: -90 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: 30, opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="absolute"
                  >
                    <Sun size={18} fill="currentColor" className="text-amber-500" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            <div className="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-2 transition-colors duration-300"></div>

            <motion.button 
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative overflow-hidden bg-[#165be9] hover:bg-[#1e3d7d] text-white px-5 py-2.5 rounded-full font-medium text-sm flex items-center gap-2 transition-colors shadow-lg shadow-[#165be9]/20 group border border-transparent dark:border-[#4a75c9]/30"
            >
              <span className="relative z-10 flex items-center gap-2">
                Request Demo <span className="text-lg leading-none group-hover:translate-x-1 transition-transform">&rarr;</span>
              </span>
              <motion.div
                className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
                animate={{ x: ['-200%', '300%'] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", repeatDelay: 1 }}
              />
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <button onClick={toggleTheme} className="text-gray-600 dark:text-gray-300 focus:outline-none p-2 rounded-full bg-gray-100 dark:bg-gray-800">
              {isDark ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white focus:outline-none">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white dark:bg-[#0a1224] border-b border-gray-100 dark:border-gray-800 px-4 pt-2 pb-4 space-y-1 overflow-hidden"
          >
            <a 
              href="#platform" 
              onClick={(e) => { e.preventDefault(); document.getElementById('platform')?.scrollIntoView({ behavior: 'smooth' }); setIsOpen(false); }}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Platform
            </a>
            <a 
              href="#ecosystem" 
              onClick={(e) => { e.preventDefault(); document.getElementById('ecosystem')?.scrollIntoView({ behavior: 'smooth' }); setIsOpen(false); }}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Ecosystem
            </a>
            <a 
              href="#products" 
              onClick={(e) => { e.preventDefault(); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }); setIsOpen(false); }}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Products
            </a>
            <a 
              href="#why-sysarc" 
              onClick={(e) => { e.preventDefault(); document.getElementById('why-sysarc')?.scrollIntoView({ behavior: 'smooth' }); setIsOpen(false); }}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              About
            </a>
            <a 
              href="#footer" 
              onClick={(e) => { e.preventDefault(); document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' }); setIsOpen(false); }}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Contact
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
