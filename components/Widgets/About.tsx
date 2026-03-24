
import React, { useEffect, useRef } from 'react';
import { SectionHeading } from '../Shared/SectionHeading';
import { ShieldCheck, Database, Award } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        }
      });

      tl.from('.about-image', {
        x: -60,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out'
      })
      .from('.about-content', {
        x: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out'
      }, '-=1')
      .from('.about-bullet', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power2.out'
      }, '-=0.6');
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={containerRef} className="py-32 px-6 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="about-image relative order-2 lg:order-1">
          <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600/20 to-emerald-600/20 rounded-[50px] blur-2xl" />
          <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-1000">
            <img 
              src="https://images.unsplash.com/photo-1519085184658-739547c609a7?auto=format&fit=crop&q=80&w=800" 
              alt="Marketing Professional" 
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-10 left-10 right-10 p-6 glass-card rounded-2xl flex items-center gap-6">
              <div className="text-4xl font-black text-blue-500">10+</div>
              <div className="text-xs font-bold uppercase tracking-widest leading-relaxed">Years of Performance <br />Marketing Experience</div>
            </div>
          </div>
        </div>

        <div className="about-content order-1 lg:order-2">
          <SectionHeading 
            badge="The Architect"
            title="Data is the Compass, Creativity is the Engine"
            subtitle="I started my journey as a data analyst, which means I don't believe in 'gut feeling'. Every dollar spent must have a measurable purpose."
          />

          <div className="space-y-8 mt-12">
            {[
              { icon: <Database />, title: 'Analytical Rigor', text: 'I track every click, every pixel, and every attribution path.' },
              { icon: <ShieldCheck />, title: 'ROI Focused', text: 'My goal isn’t to spend your budget, it’s to multiply it.' },
              { icon: <Award />, title: 'Certified Expert', text: 'Google Premier Partner and Meta Blueprint Certified Strategist.' },
            ].map((item, i) => (
              <div key={i} className="about-bullet flex items-start gap-6 group">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">{item.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4 opacity-50">
            <img src="https://upload.wikimedia.org/wikipedia/commons/c/c7/Google_Ads_logo.svg" className="h-8 grayscale" alt="Google Ads" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg" className="h-8 grayscale" alt="Meta" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/Shopify_Logo.png" className="h-8 grayscale" alt="Shopify" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
