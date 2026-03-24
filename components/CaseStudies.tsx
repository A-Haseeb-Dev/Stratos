
import React, { useState } from 'react';
import { CASE_STUDIES } from '../constants';
import { SectionHeading } from './SectionHeading';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

const CaseStudies: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'SaaS' | 'E-commerce' | 'B2B'>('All');

  const filteredStudies = filter === 'All' 
    ? CASE_STUDIES 
    : CASE_STUDIES.filter(s => s.category === filter);

  return (
    <section id="case-studies" className="py-32 px-6 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <SectionHeading 
            badge="Case Studies"
            title="Real Outcomes"
            subtitle="I don't just run ads; I architect growth engines. Take a look at how I've scaled global brands."
          />
          
          <div className="flex p-1 bg-white/5 rounded-full border border-white/10 self-start md:mb-16">
            {['All', 'SaaS', 'E-commerce', 'B2B'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${
                  filter === cat ? 'bg-white text-black' : 'text-gray-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {filteredStudies.map((study) => (
            <div 
              key={study.id}
              className="group flex flex-col bg-white/[0.02] border border-white/5 rounded-[40px] overflow-hidden hover:border-blue-500/20 transition-all duration-500"
            >
              <div className="relative h-64 sm:h-80 overflow-hidden">
                <img 
                  src={study.image} 
                  alt={study.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-blue-500 text-white text-[10px] font-bold uppercase tracking-widest">
                  {study.category}
                </div>
              </div>

              <div className="p-10 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-3xl font-bold group-hover:text-blue-500 transition-colors">{study.title}</h3>
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-blue-500 group-hover:border-blue-500 transition-all">
                    <ArrowUpRight className="w-6 h-6" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  {study.metrics.map((m, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <div className="text-2xl font-black text-white">{m.value}</div>
                      <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 mb-8">
                  <p className="text-gray-400 text-sm leading-relaxed">
                    <strong className="text-white block mb-1">Challenge:</strong>
                    {study.problem}
                  </p>
                </div>

                <div className="mt-auto pt-6 border-t border-white/5">
                  <div className="flex flex-wrap gap-3">
                    {study.results.map((res, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs font-medium text-gray-300">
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

        <div className="mt-20 text-center">
          <p className="text-gray-400 mb-8 italic">Want to see the full audit behind these numbers?</p>
          <button className="px-10 py-5 bg-blue-600 rounded-full font-extrabold hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/20">
            Download Detailed Case Study
          </button>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
