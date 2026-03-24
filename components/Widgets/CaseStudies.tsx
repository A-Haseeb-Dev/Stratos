
import React, { useState, useEffect, useRef } from 'react';
import { CASE_STUDIES } from '../../constants';
import { SectionHeading } from '../Shared/SectionHeading';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CaseStudies: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'SaaS' | 'E-commerce' | 'B2B'>('All');
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredStudies = filter === 'All' 
    ? CASE_STUDIES 
    : CASE_STUDIES.filter(s => s.category === filter);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.refresh();

      gsap.fromTo('.study-card', 
        {
          y: 60,
          opacity: 0,
        },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
          },
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.2,
          ease: 'power4.out',
          overwrite: true
        }
      );
    }, containerRef.current);

    return () => ctx.revert();
  }, [filter]);

  return (
    <section id="case-studies" ref={containerRef} className="py-20 md:py-32 px-4 md:px-6 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-20 gap-8">
          <SectionHeading 
            badge="Case Studies"
            title="Real Outcomes"
            subtitle="Explore how we've helped founders scale through rigorous testing and strategic execution."
          />
          
          <div className="flex p-1 bg-white/5 rounded-full border border-white/10 self-start md:mb-20 overflow-x-auto no-scrollbar max-w-full">
            {['All', 'SaaS', 'E-commerce', 'B2B'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`whitespace-nowrap px-5 md:px-8 py-2 md:py-2.5 rounded-full text-[10px] md:text-xs font-black transition-all ${
                  filter === cat ? 'bg-white text-black' : 'text-gray-500 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {filteredStudies.map((study) => (
            <div 
              key={study.id}
              className="study-card group flex flex-col bg-white/[0.01] border border-white/5 rounded-[32px] md:rounded-[40px] overflow-hidden hover:border-blue-500/30 transition-all duration-700"
            >
              <div className="relative h-56 sm:h-72 lg:h-80 overflow-hidden">
                <img 
                  src={study.image} 
                  alt={study.title}
                  className="w-full h-full object-cover transition-transform duration-1000 md:group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 md:top-6 md:left-6 px-4 py-1.5 rounded-full bg-blue-600 text-white text-[9px] font-black uppercase tracking-widest">
                  {study.category}
                </div>
              </div>

              <div className="p-6 md:p-10 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-6 md:mb-8">
                  <h3 className="text-2xl md:text-3xl font-black tracking-tight group-hover:text-blue-500 transition-colors">{study.title}</h3>
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-600 transition-all">
                    <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 md:gap-6 mb-8">
                  {study.metrics.map((m, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <div className="text-xl md:text-2xl font-black text-white">{m.value}</div>
                      <div className="text-[9px] md:text-[10px] uppercase tracking-widest text-gray-500 font-black">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 mb-8">
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                    <strong className="text-white block mb-1">Challenge:</strong>
                    {study.problem}
                  </p>
                </div>

                <div className="mt-auto pt-6 border-t border-white/5">
                  <div className="flex flex-wrap gap-x-6 gap-y-3">
                    {study.results.map((res, i) => (
                      <div key={i} className="flex items-center gap-2 text-[10px] md:text-xs font-bold text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        {res}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 md:mt-24 text-center px-4">
          <p className="text-gray-500 mb-8 italic text-sm md:text-lg">Want the full breakdown of our methodology?</p>
          <button className="w-full sm:w-auto px-10 py-5 bg-blue-600 text-white rounded-full font-black text-base md:text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/40 transform active:scale-95">
            Download Growth Playbook
          </button>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;