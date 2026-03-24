
import React, { useEffect, useRef } from 'react';
import { SERVICES } from '../constants';
import { SectionHeading } from './SectionHeading';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';

const Services: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        },
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'expo.out'
      });
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={containerRef} className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading 
          badge="What I Do"
          title="Engineered for Performance"
          subtitle="I focus on the metrics that actually move the needle for your business. No fluff, just results-driven execution."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <div 
              key={service.id}
              className="service-card group p-8 rounded-3xl glass-card relative overflow-hidden flex flex-col justify-between h-[320px] hover:border-blue-500/30 transition-colors"
            >
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="w-5 h-5 text-blue-500 rotate-[-45deg]" />
              </div>

              <div>
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-8 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-4 text-xs font-bold text-blue-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all">
                Learn more
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
