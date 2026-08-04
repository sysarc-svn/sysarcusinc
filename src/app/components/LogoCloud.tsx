import React from 'react';
import { motion } from 'motion/react';
import logo1 from 'figma:asset/c46ce8337c73684246be3634ab64c46940c4bbaa.png';
import logo2 from 'figma:asset/74cfa474abc1ff192eb39db0b4b114efe7746136.png';
import logo3 from 'figma:asset/07f282bf53ef3674b288cf6a14d87ffcd83f2aae.png';
import logo4 from 'figma:asset/c80cb1c4423eb1d37b0297ab61b8753e28b773bc.png';
import logo5 from 'figma:asset/a76f8ec3b4c56fc9e031273780667b40a38b3815.png';
import logo6 from 'figma:asset/a4d688fa7cb1883dbc6ab5ccad697309b953c428.png';
import newLogo from '../../imports/image_(12).png';

export function LogoCloud() {
  const logos = [
    { src: logo1, alt: 'ADCB' },
    { src: logo2, alt: 'Al Masraf' },
    { src: logo3, alt: 'Xtenda' },
    { src: logo4, alt: 'FHLBank Indianapolis' },
    { src: logo5, alt: 'FHLBank Atlanta' },
    { src: logo6, alt: 'Highpoint Funds' },
    { src: newLogo, alt: 'New Trusted Partner' },
  ];

  // Duplicate the array twice to ensure smooth scrolling
  const duplicatedLogos = [...logos, ...logos, ...logos];

  return (
    <section className="relative py-12 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-[#0b1120] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold tracking-widest text-gray-400 dark:text-gray-500 uppercase mb-8">
          Trusted By financial institutions and program administrators across multiple regions.
        </p>
        
        {/* Infinite Marquee Scroll */}
        <div className="relative flex overflow-hidden">
          {/* Fading Edges */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white dark:from-[#0b1120] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white dark:from-[#0b1120] to-transparent z-10 pointer-events-none" />

          <motion.div 
            className="flex flex-row items-center w-max gap-16 md:gap-24 pl-16 md:pl-24"
            animate={{ x: ["0%", "-33.333333%"] }}
            transition={{ 
              repeat: Infinity, 
              ease: "linear", 
              duration: 20 
            }}
          >
            {duplicatedLogos.map((logo, index) => (
              <div 
                key={index}
                className="flex items-center justify-center transition-all duration-300"
              >
                <img 
                  src={logo.src} 
                  alt={logo.alt} 
                  className="h-10 md:h-12 w-auto object-contain max-w-[150px] md:max-w-[200px]"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
