
import React from 'react';
import Process from './components/Process';
import LeadMagnet from './components/LeadMagnet';
import { SectionHeading } from './components/SectionHeading';

const ProcessPage: React.FC = () => {
  return (
    <div className="pt-32 bg-[#0a0a0a] animate-in">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge="Methodology"
          title="The Growth Engine"
          subtitle="Success isn't accidental. It's the result of a rigorous, repeatable system for identifying and scaling leverage."
          centered
        />
        <Process />
        
        <section className="py-24 bg-[#0d0d0d] rounded-[60px] border border-white/5 mb-20 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { q: "How long until we see results?", a: "Quick wins are often identified in the first 14 days. Substantial scaling usually begins in month 2." },
                { q: "Do you work with startups?", a: "Yes, specifically venture-backed SaaS and D2C brands that have product-market fit." },
                { q: "What tools do you use?", a: "The stack varies, but typically includes GA4, Meta Ads Manager, and HighLevel for CRM." },
                { q: "What is your pricing model?", a: "I work on a hybrid model: a base retainer plus a performance fee based on generated revenue." }
              ].map((faq, i) => (
                <div key={i} className="p-8 glass-card rounded-3xl">
                  <h4 className="font-bold text-white mb-4">Q: {faq.q}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <LeadMagnet />
    </div>
  );
};

export default ProcessPage;
