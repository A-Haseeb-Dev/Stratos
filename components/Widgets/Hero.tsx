
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import gsap from 'gsap';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      const elements = [
        badgeRef.current,
        headlineRef.current,
        subheadlineRef.current,
        ctaRef.current
      ];

      // Use .from to avoid conflict with initial visibility
      tl.from(elements, { 
        opacity: 0, 
        y: 100,
        filter: 'blur(20px)',
        scale: 0.95,
        rotateX: -15,
        duration: 1.8, 
        stagger: 0.15, 
        ease: 'expo.out',
        delay: 0.2
      });

      // Background shapes floating animation
      gsap.to('.floating-shape', {
        y: 'random(-50, 50)',
        x: 'random(-50, 50)',
        rotation: 'random(-25, 25)',
        duration: 'random(6, 10)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 40;
        const yPos = (clientY / window.innerHeight - 0.5) * 40;

        gsap.to('.floating-shape', {
          xPercent: xPos,
          yPercent: yPos,
          duration: 2,
          ease: 'power2.out'
        });
      };

      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 md:px-6 pt-24 overflow-hidden perspective-2000">
      <div className="absolute top-1/4 left-1/4 w-64 md:w-[600px] h-64 md:h-[600px] bg-blue-600/[0.08] rounded-full blur-[100px] md:blur-[160px] -z-10 floating-shape" />
      <div className="absolute bottom-1/4 right-1/4 w-80 md:w-[800px] h-80 md:h-[800px] bg-emerald-600/[0.04] rounded-full blur-[120px] md:blur-[200px] -z-10 floating-shape" />
      
      <div className="max-w-7xl mx-auto z-10">
        <div 
          ref={badgeRef}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm mb-8 md:mb-12"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.3em] text-gray-400">Trusted by Global Founders</span>
        </div>

        <h1 
          ref={headlineRef}
          className="text-4xl sm:text-6xl md:text-8xl lg:text-[10rem] font-[950] leading-[0.9] mb-8 md:mb-12 tracking-[-0.04em] text-white"
        >
          Engineering <br className="hidden md:block" /> <span className="text-blue-500 italic">Predictable</span> Scale
        </h1>

        <p 
          ref={subheadlineRef}
          className="text-base sm:text-lg md:text-2xl text-gray-400 max-w-2xl md:max-w-4xl mx-auto mb-12 md:mb-20 font-medium leading-[1.6] px-4"
        >
          High-conversion growth frameworks for category-leading brands. We merge data science with human psychology to build your most aggressive revenue engine.
        </p>

        <div 
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 md:gap-10 px-4"
        >
          <Link 
            to="/contact"
            className="w-full sm:w-auto group relative px-14 py-6 bg-white text-black rounded-full font-black text-xl flex items-center justify-center gap-3 hover:bg-blue-600 hover:text-white transition-all duration-500 transform hover:translate-y-[-6px] shadow-[0_20px_50px_rgba(59,130,246,0.15)] overflow-hidden"
          >
            <span className="relative z-10">Start Your Audit</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform relative z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </Link>
          <Link 
            to="/case-studies"
            className="w-full sm:w-auto px-14 py-6 border border-white/10 hover:border-white/50 hover:bg-white/[0.02] rounded-full font-black text-xl transition-all duration-500 backdrop-blur-sm"
          >
            View Outcomes
          </Link>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-10 hidden md:block">
        <ChevronDown className="w-8 h-8" />
      </div>
    </section>
  );
};

export default Hero;
