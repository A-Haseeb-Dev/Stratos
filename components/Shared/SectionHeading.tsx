
import React from 'react';

interface Props {
  badge: string;
  title: string;
  subtitle: string;
  centered?: boolean;
}

export const SectionHeading: React.FC<Props> = ({ badge, title, subtitle, centered = false }) => {
  return (
    <div className={`mb-10 md:mb-16 ${centered ? 'text-center mx-auto' : 'text-left'}`}>
      <span className="inline-block px-4 py-1.5 mb-4 md:mb-6 text-[9px] md:text-xs font-black tracking-[0.3em] text-blue-500 uppercase rounded-full bg-blue-500/10 border border-blue-500/20">
        {badge}
      </span>
      <h2 className="text-3xl md:text-5xl lg:text-6xl font-[900] mb-4 md:mb-6 leading-[1.1] tracking-tight">
        {title}
      </h2>
      <p className={`text-gray-400 text-sm md:text-lg max-w-2xl leading-relaxed ${centered ? 'mx-auto' : ''}`}>
        {subtitle}
      </p>
    </div>
  );
};
