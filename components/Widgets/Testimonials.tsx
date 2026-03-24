
import React, { useEffect, useRef } from 'react';
import { TESTIMONIALS } from '../../constants';
import { SectionHeading } from '../Shared/SectionHeading';
import gsap from 'gsap';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.testimonial-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
      });
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <SectionHeading 
          badge="Social Proof"
          title="What Industry Leaders Say"
          subtitle="Don't just take my word for it. Here is how I've helped founders and CEOs transform their growth trajectory."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          {TESTIMONIALS.map((t) => (
            <div 
              key={t.id}
              className="testimonial-card glass-card p-10 rounded-[40px] relative overflow-hidden group hover:bg-white/[0.05] transition-colors"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-blue-500/10 group-hover:text-blue-500/20 transition-colors" />
              
              <p className="text-xl md:text-2xl font-medium leading-relaxed mb-10 text-gray-200 italic">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-4">
                <img 
                  src={t.avatar} 
                  alt={t.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-blue-500/20"
                />
                <div>
                  <h4 className="font-bold text-white">{t.name}</h4>
                  <p className="text-gray-500 text-sm">{t.role}, {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
