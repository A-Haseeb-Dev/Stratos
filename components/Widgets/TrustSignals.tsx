
import React, { useEffect, useRef } from 'react';
import { METRICS, LOGOS } from '../../constants';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TrustSignals: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Refresh ScrollTrigger to ensure accurate positions after Hero load
      ScrollTrigger.refresh();

      // Explicitly define entry and exit states for the metrics
      gsap.fromTo('.metric-card', 
        {
          y: 60,
          opacity: 0,
          scale: 0.9,
        },
        {
          scrollTrigger: {
            trigger: metricsRef.current,
            start: 'top 90%', // Trigger slightly earlier for better UX
            toggleActions: 'play none none none'
          },
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: 'power4.out',
          overwrite: true
        }
      );

      // Reveal for the brand logos
      gsap.fromTo('.trust-logo', 
        {
          opacity: 0,
          y: 20
        },
        {
          scrollTrigger: {
            trigger: '.logos-container',
            start: 'top 95%',
          },
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
          overwrite: true
        }
      );
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-16 md:py-32 border-y border-white/5 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div ref={metricsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 mb-20 md:mb-32">
          {METRICS.map((metric, idx) => (
            <div 
              key={idx} 
              className="metric-card p-8 md:p-10 rounded-[32px] glass-card flex flex-col items-center text-center group hover:bg-white/[0.05] transition-all duration-500 hover:translate-y-[-8px] hover:border-blue-500/20"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-blue-600/10 flex items-center justify-center text-blue-500 mb-6 md:mb-8 group-hover:scale-110 transition-transform duration-500">
                {metric.icon}
              </div>
              <div className="text-4xl md:text-6xl font-black mb-2 md:mb-3 text-white tracking-tighter">
                {metric.value}
              </div>
              <div className="text-gray-500 font-black uppercase tracking-[0.3em] text-[10px] md:text-[11px]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center logos-container">
          <p className="text-gray-500 text-[10px] md:text-xs font-black uppercase tracking-[0.5em] mb-12 text-center px-4 opacity-50">Global Powerhouses Scaling with Stratos</p>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 lg:gap-28 opacity-30 grayscale hover:grayscale-0 transition-all duration-1000">
            {LOGOS.map((logo, idx) => (
              <span key={idx} className="trust-logo text-xl md:text-3xl font-black tracking-tighter hover:text-white hover:scale-105 transition-transform">{logo}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;
