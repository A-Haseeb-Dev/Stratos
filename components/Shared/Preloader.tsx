
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(preloaderRef.current, {
          yPercent: -100,
          duration: 1.2,
          ease: 'power4.inOut',
          onComplete: onComplete,
        });
      },
    });

    // Progress animation
    const progressObj = { value: 0 };
    gsap.to(progressObj, {
      value: 100,
      duration: 2.5,
      ease: 'none',
      onUpdate: () => {
        setProgress(Math.round(progressObj.value));
      },
    });

    tl.fromTo(
      textRef.current?.children || [],
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 1,
        ease: 'power4.out',
      }
    )
    .to(progressRef.current, {
      scaleX: 1,
      duration: 2.5,
      ease: 'none',
    }, 0)
    .to(textRef.current?.children || [], {
      y: -100,
      opacity: 0,
      stagger: 0.05,
      duration: 0.8,
      ease: 'power4.in',
      delay: 0.5,
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0a0a0a] overflow-hidden"
    >
      <div className="relative flex flex-col items-center">
        <div
          ref={textRef}
          className="flex overflow-hidden text-4xl md:text-7xl font-black tracking-tighter text-white mb-8"
        >
          {"STRATOS".split("").map((char, i) => (
            <span key={i} className="inline-block">
              {char}
            </span>
          ))}
        </div>
        
        <div className="w-48 md:w-64 h-[2px] bg-white/10 relative overflow-hidden rounded-full">
          <div
            ref={progressRef}
            className="absolute top-0 left-0 h-full w-full bg-blue-600 origin-left scale-x-0"
          />
        </div>
        
        <div className="mt-4 font-mono text-[10px] md:text-xs tracking-[0.3em] text-gray-500 uppercase">
          Initializing Systems — {progress}%
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px]" />
      </div>
    </div>
  );
};

export default Preloader;
