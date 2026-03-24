
// Add React import to fix 'Cannot find namespace React' error on line 6
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface CaseStudy {
  id: string;
  category: 'SaaS' | 'E-commerce' | 'B2B';
  title: string;
  problem: string;
  strategy: string;
  results: string[];
  metrics: { label: string; value: string }[];
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

export interface NavItem {
  label: string;
  href: string;
}
