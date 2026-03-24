
import React from 'react';

interface Props {
  badge: string;
  title: string;
  subtitle: string;
  centered?: boolean;
}

export const SectionHeading: React.FC<Props> = ({ badge, title, subtitle, centered = false }) => {
  return (
    <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
      <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-blue-500 uppercase rounded-full bg-blue-500/10 border border-blue-500/20">
        {badge}
      </span>
      <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
        {title}
      </h2>
      <p className="text-gray-400 text-lg max-w-2xl mx-auto lg:mx-0">
        {subtitle}
      </p>
    </div>
  );
};
