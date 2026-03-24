
import React from 'react';
import { Mail, ArrowRight, CheckCircle } from 'lucide-react';

const LeadMagnet: React.FC = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto rounded-[50px] bg-gradient-to-br from-blue-900/40 via-blue-800/10 to-emerald-900/10 border border-blue-500/20 p-12 lg:p-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[100px] -z-10" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="px-4 py-1 rounded-full bg-blue-500 text-white text-[10px] font-black uppercase tracking-widest mb-6 inline-block">Free Audit</span>
            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Get Your Free <br />Growth Roadmap</h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              I’ll analyze your current funnel and provide 3 actionable insights to increase your revenue by at least 20% in the next 30 days. No catch.
            </p>
            
            <ul className="space-y-4">
              {['Full Conversion Audit', 'Competitor Ad Analysis', 'Channel Opportunity Map'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-bold text-gray-300">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card p-10 rounded-3xl">
            <form className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-700 focus:border-blue-500 transition-all outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Work Email</label>
                <input 
                  type="email" 
                  placeholder="john@company.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-700 focus:border-blue-500 transition-all outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Website URL</label>
                <input 
                  type="url" 
                  placeholder="https://company.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-700 focus:border-blue-500 transition-all outline-none"
                />
              </div>
              <button className="w-full py-4 bg-white text-black rounded-xl font-black text-lg flex items-center justify-center gap-2 hover:bg-blue-600 hover:text-white transition-all transform hover:scale-[1.02]">
                Claim My Free Audit
                <ArrowRight className="w-5 h-5" />
              </button>
              <p className="text-center text-[10px] text-gray-600 uppercase font-bold tracking-tighter">I respect your privacy. No spam, ever.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadMagnet;
