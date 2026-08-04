import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LogoCloud } from './components/LogoCloud';
import { Features } from './components/Features';
import { Capabilities } from './components/Capabilities';
import { WorkflowArchitecture } from './components/WorkflowArchitecture';
import { ProductsPlatforms } from './components/ProductsPlatforms';
import { UseCases } from './components/UseCases';
import { WhySysArc } from './components/WhySysArc';
import { Testimonial } from './components/Testimonial';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-white text-gray-900 font-sans selection:bg-[#3b28cc] selection:text-white">
      <Navbar />
      <main className="relative">
        <Hero />
        <LogoCloud />
        <Features />
        <UseCases />
        <Capabilities />
        <ProductsPlatforms />
        <WorkflowArchitecture />
        <WhySysArc />
        <Testimonial />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
