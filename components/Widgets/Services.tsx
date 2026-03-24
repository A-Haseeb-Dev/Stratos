
import React, { useEffect, useRef } from 'react';
import { SERVICES } from '../../constants';
import { SectionHeading } from '../Shared/SectionHeading';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Services: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Refresh ScrollTrigger to ensure accurate positions
      ScrollTrigger.refresh();

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        }
      });

      tl.fromTo('.services-heading', 
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out'
        }
      )
      .fromTo('.service-card', 
        {
          y: 60,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.1,
          ease: 'expo.out',
          overwrite: true
        }, 
        '-=0.4'
      );
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={containerRef} className="py-20 md:py-32 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="services-heading">
          <SectionHeading 
            badge="Core Pillars"
            title="Profit-Obsessed Solutions"
            subtitle="We focus on the metrics that actually impact your bottom line. No fluff, no vanity metrics—just growth."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {SERVICES.map((service) => (
            <div 
              key={service.id}
              className="service-card group p-6 md:p-8 rounded-[32px] glass-card relative overflow-hidden flex flex-col justify-between h-auto sm:h-[340px] hover:border-blue-500/40 transition-all duration-500"
            >
              <div className="absolute top-0 right-0 p-4 opacity-0 md:group-hover:opacity-100 transition-opacity">
                <ArrowRight className="w-5 h-5 text-blue-500 rotate-[-45deg]" />
              </div>

              <div>
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-6 md:mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                  {service.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-black mb-3 md:mb-4 tracking-tight">{service.title}</h3>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="text-xs font-black text-blue-500 uppercase tracking-[0.2em] md:opacity-0 md:group-hover:opacity-100 transform md:translate-y-2 md:group-hover:translate-y-0 transition-all">
                Learn Methodology
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;