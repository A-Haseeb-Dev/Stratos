
import React from 'react';
import Services from './components/Services';
import LeadMagnet from './components/LeadMagnet';
import { SectionHeading } from './components/SectionHeading';
import { CheckCircle, BarChart, Rocket, Shield, Globe } from 'lucide-react';

const ServicesPage: React.FC = () => {
  return (
    <div className="pt-32 bg-[#0a0a0a] animate-in">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge="Expertise"
          title="Revenue-First Solutions"
          subtitle="I build growth engines, not just marketing campaigns. Every service is a strategic pillar designed to support your scale."
          centered
        />
        <Services />
        
        <section className="py-24 border-t border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-black mb-8 leading-tight">Beyond the Click: <br /><span className="text-blue-500 italic">Predictable</span> Results.</h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Most agencies focus on vanity metrics like 'reach' and 'impressions'. I focus on your P&L. I look at the unit economics of your growth—CAC, LTV, and Payback Periods.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Psychology-First Ad Creative", desc: "Interrupting the scroll with visual hooks and copy that speaks directly to the customer's pain." },
                  { title: "Full-Funnel CRO", desc: "Removing every ounce of friction from the first ad click to the final 'Thank You' page." },
                  { title: "Retention Loops", desc: "Setting up automated systems to turn one-time buyers into lifetime brand advocates." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: <BarChart className="text-blue-500" />, val: "+137%", label: "Avg. Conv. Lift" },
                { icon: <Rocket className="text-emerald-500" />, val: "4.2x", label: "Median ROAS" },
                { icon: <Shield className="text-purple-500" />, val: "$12M+", label: "Spend Managed" },
                { icon: <Globe className="text-rose-500" />, val: "15+", label: "Markets Scaled" }
              ].map((card, i) => (
                <div key={i} className={`glass-card p-8 rounded-3xl flex flex-col items-center text-center ${i % 2 !== 0 ? 'translate-y-8' : ''}`}>
                  <div className="mb-4">{card.icon}</div>
                  <div className="text-3xl font-black mb-2">{card.val}</div>
                  <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{card.label}</div>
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

export default ServicesPage;
