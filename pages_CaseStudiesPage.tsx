
import React from 'react';
import CaseStudies from './components/CaseStudies';
import LeadMagnet from './components/LeadMagnet';
import { SectionHeading } from './components/SectionHeading';

const CaseStudiesPage: React.FC = () => {
  return (
    <div className="pt-32 bg-[#0a0a0a] animate-in">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge="Evidence"
          title="Proven Track Record"
          subtitle="Numbers don't lie. Explore the data-backed strategies that have generated over $85M in revenue for my clients."
          centered
        />
        <CaseStudies />
        
        <section className="py-24 bg-[#0d0d0d] rounded-[60px] border border-white/5 mb-20">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-3xl font-bold mb-6">The Stratos ROI Commitment</h2>
            <p className="text-gray-400 text-lg mb-12">
              Every case study above started with an audit. I don't take on clients unless I am 100% confident I can deliver a minimum 3x return on the investment. 
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 glass-card rounded-2xl">
                <div className="text-5xl font-black text-blue-500 mb-2">94%</div>
                <div className="text-xs font-bold uppercase tracking-widest text-gray-500">Client Retention Rate</div>
              </div>
              <div className="p-8 glass-card rounded-2xl">
                <div className="text-5xl font-black text-emerald-500 mb-2">280%</div>
                <div className="text-xs font-bold uppercase tracking-widest text-gray-500">Average Annual Growth</div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <LeadMagnet />
    </div>
  );
};

export default CaseStudiesPage;
