
import React, { useEffect, useRef } from 'react';
import { SectionHeading } from '../Shared/SectionHeading';
import gsap from 'gsap';

const STEPS = [
  {
    title: 'Research & Audit',
    desc: 'Diving deep into your data, customer psychology, and competitor landscapes to find untapped opportunities.',
    color: 'bg-blue-500'
  },
  {
    title: 'Strategy & Planning',
    desc: 'Crafting a surgical growth roadmap with clear KPIs, channel selection, and funnel architecture.',
    color: 'bg-emerald-500'
  },
  {
    title: 'Execution & Testing',
    desc: 'Launching high-fidelity campaigns and landing pages. Continuous iterative testing to find winners.',
    color: 'bg-purple-500'
  },
  {
    title: 'Scale & Optimize',
    desc: 'Aggressively scaling the winning variants while optimizing the backend for maximum profitability.',
    color: 'bg-rose-500'
  }
];

const Process: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.step-item', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 60%',
        },
        x: -50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
      });
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={containerRef} className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading 
          badge="The System"
          title="Predictable Success"
          subtitle="A battle-tested 4-step framework designed to remove the guesswork from marketing."
          centered
        />

        <div className="relative mt-20">
          {/* Vertical line for desktop */}
          <div className="absolute left-[20px] lg:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-500 via-emerald-500 to-rose-500 opacity-20 hidden lg:block" />
          
          <div className="space-y-16">
            {STEPS.map((step, idx) => (
              <div key={idx} className={`step-item flex flex-col lg:flex-row items-center gap-12 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="lg:w-1/2 flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
                  <div className={`w-12 h-12 rounded-full ${step.color} flex items-center justify-center text-white font-black text-xl mb-6 shadow-xl shadow-white/5`}>
                    {idx + 1}
                  </div>
                  <h3 className="text-3xl font-bold mb-4">{step.title}</h3>
                  <p className="text-gray-400 max-w-md leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                
                <div className="lg:w-1/2 flex justify-center">
                   <div className="w-full h-48 lg:h-64 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center group hover:border-white/20 transition-all overflow-hidden relative">
                      <div className={`absolute inset-0 opacity-10 blur-3xl ${step.color}`} />
                      <div className="relative text-5xl font-black text-white/20 group-hover:text-white/40 transition-colors tracking-tighter uppercase italic">
                        Phase 0{idx + 1}
                      </div>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
