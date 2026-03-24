
import React from 'react';
import Hero from './components/Hero';
import TrustSignals from './components/TrustSignals';
import Services from './components/Services';
import CaseStudies from './components/CaseStudies';
import Process from './components/Process';
import About from './components/About';
import Testimonials from './components/Testimonials';
import LeadMagnet from './components/LeadMagnet';

const HomePage: React.FC = () => {
  return (
    <div className="animate-in">
      <Hero />
      <TrustSignals />
      <Services />
      <div className="py-20 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
           <p className="text-gray-500 text-sm font-bold uppercase tracking-widest mb-12">Featured Insight</p>
           <div className="glass-card p-12 rounded-[40px] text-center max-w-3xl border border-blue-500/10">
              <h2 className="text-3xl font-bold mb-6 italic">"Marketing isn't about finding customers for your products. It's about finding products for your customers' desires."</h2>
              <div className="w-12 h-1 bg-blue-500 mx-auto rounded-full"></div>
           </div>
        </div>
      </div>
      <CaseStudies />
      <Process />
      <About />
      <Testimonials />
      <LeadMagnet />
    </div>
  );
};

export default HomePage;
