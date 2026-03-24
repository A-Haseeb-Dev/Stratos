
import React, { useEffect, useRef } from 'react';
import { METRICS, LOGOS } from '../constants';
import gsap from 'gsap';

const TrustSignals: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.metric-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out'
      });
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 border-y border-white/5 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {METRICS.map((metric, idx) => (
            <div 
              key={idx} 
              className="metric-card p-8 rounded-2xl glass-card flex flex-col items-center text-center group hover:bg-white/5 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 transition-transform">
                {metric.icon}
              </div>
              <div className="text-4xl md:text-5xl font-black mb-2 text-white">
                {metric.value}
              </div>
              <div className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center">
          <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.3em] mb-12">Trusted by industry leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            {LOGOS.map((logo, idx) => (
              <span key={idx} className="text-2xl font-bold tracking-tight">{logo}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;
