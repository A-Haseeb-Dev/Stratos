
import React, { useEffect, useRef } from 'react';
import { Mail, ArrowRight, CheckCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LeadMagnet: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        }
      });

      tl.from('.lead-magnet-card', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out'
      })
      .from('.lead-content', {
        x: -30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      }, '-=0.8')
      .from('.lead-form', {
        x: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      }, '-=1');
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-12 md:py-24 px-4 md:px-6">
      <div className="lead-magnet-card max-w-6xl mx-auto rounded-[32px] md:rounded-[50px] bg-gradient-to-br from-blue-900/30 via-black to-emerald-900/10 border border-white/10 p-8 md:p-16 lg:p-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-blue-600/10 blur-[80px] md:blur-[120px] -z-10" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="lead-content">
            <span className="px-4 py-1.5 rounded-full bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest mb-6 inline-block">Exclusive Offer</span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-6 leading-[1.1] tracking-tight">Claim Your <br className="hidden md:block" />Growth Roadmap</h2>
            <p className="text-gray-400 text-base md:text-lg mb-8 md:mb-10 leading-relaxed">
              We’ll audit your entire acquisition funnel and pinpoint 3 specific levers to increase your profit margin by 25% or more. No charge, just value.
            </p>
            
            <ul className="space-y-4 md:space-y-5">
              {['Full Conversion Funnel Audit', 'Competitor Creative Analysis', 'Growth Channel Opportunity Map'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm md:text-base font-bold text-gray-200">
                  <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-emerald-500 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lead-form glass-card p-6 md:p-10 rounded-3xl border-white/10">
            <form className="space-y-5 md:space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Name</label>
                <input 
                  type="text" 
                  placeholder="Your full name" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                <input 
                  type="email" 
                  placeholder="you@company.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Company URL</label>
                <input 
                  type="url" 
                  placeholder="https://brand.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none"
                />
              </div>
              <button className="w-full py-4 bg-white text-black rounded-xl font-black text-lg flex items-center justify-center gap-2 hover:bg-blue-600 hover:text-white transition-all transform hover:scale-[1.02] shadow-xl">
                Get My Roadmap
                <ArrowRight className="w-5 h-5" />
              </button>
              <p className="text-center text-[10px] text-gray-600 uppercase font-bold tracking-tight">Limited to 5 audits per month. NDA provided.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadMagnet;
