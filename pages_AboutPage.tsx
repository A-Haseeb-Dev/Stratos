
import React from 'react';
import About from './components/About';
import LeadMagnet from './components/LeadMagnet';
import { SectionHeading } from './components/SectionHeading';
import { Zap, Users, TrendingUp } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-32 bg-[#0a0a0a] animate-in">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge="The Architect"
          title="Engineering Growth"
          subtitle="I build systems that turn marketing spend into a predictable revenue generator."
          centered
        />
        <About />
        
        <section className="py-24 border-t border-white/5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Zap className="text-blue-500 w-5 h-5" /> My Philosophy
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                In a world of noise, clarity wins. I strip away the buzzwords and focus on the fundamental psychology of why people buy.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Users className="text-blue-500 w-5 h-5" /> Partnership
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                I don't act as a vendor. I act as an embedded Growth Lead. Your business success is my only metric for performance.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="text-blue-500 w-5 h-5" /> Innovation
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                The digital landscape changes weekly. I spend 10+ hours a week in R&D to ensure your brand stays ahead of the curve.
              </p>
            </div>
          </div>
        </section>
      </div>
      <LeadMagnet />
    </div>
  );
};

export default AboutPage;
