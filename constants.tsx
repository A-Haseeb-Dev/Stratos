
import React from 'react';
import { 
  Zap, 
  BarChart3, 
  Target, 
  Layers, 
  Search, 
  TrendingUp, 
  Users, 
  Award,
  ArrowUpRight
} from 'lucide-react';
import { Service, CaseStudy, Testimonial, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Services', href: '/services' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'About', href: '/about' },
  { label: 'Process', href: '/process' },
];

export const SERVICES: Service[] = [
  {
    id: 'growth-strategy',
    title: 'Growth Strategy',
    description: 'Bespoke roadmaps to scale revenue through data-backed market analysis and strategic positioning.',
    icon: <Target className="w-6 h-6" />,
  },
  {
    id: 'performance-marketing',
    title: 'Performance Marketing',
    description: 'High-ROI ad campaigns across Meta, Google, and LinkedIn optimized for the bottom line.',
    icon: <Zap className="w-6 h-6" />,
  },
  {
    id: 'funnel-optimization',
    title: 'Funnel Optimization',
    description: 'Plugging leaks in your conversion path to maximize customer lifetime value and lower CAC.',
    icon: <Layers className="w-6 h-6" />,
  },
  {
    id: 'cro-analytics',
    title: 'CRO & Analytics',
    description: 'Scientific A/B testing and behavioral tracking to turn every visitor into a growth opportunity.',
    icon: <BarChart3 className="w-6 h-6" />,
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: '1',
    category: 'SaaS',
    title: 'SaaS Growth Sprint',
    problem: 'Client had high traffic but low free-to-paid conversion rates.',
    strategy: 'Implemented interactive onboarding and personalized email drip campaigns.',
    results: [
      'Increased conversion rate by 137%',
      'Reduced churn by 22%',
      'Scaled MRR from $50k to $120k'
    ],
    metrics: [
      { label: 'Conv. Rate', value: '+137%' },
      { label: 'LTV', value: '+$400' }
    ],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '2',
    category: 'E-commerce',
    title: 'D2C Scale-Up',
    problem: 'Rising CAC was making the brand unprofitable on Facebook ads.',
    strategy: 'Diversified to TikTok/Pinterest and redesigned landing pages for mobile.',
    results: [
      '4.2x ROAS maintained at scale',
      'Inventory sold out in 45 days',
      '3x increase in repeat customers'
    ],
    metrics: [
      { label: 'ROAS', value: '4.2x' },
      { label: 'Revenue', value: '$2.1M' }
    ],
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'CEO',
    company: 'FlowState SaaS',
    quote: "Stratos transformed our user acquisition. We saw a 3x return on our ad spend within the first month.",
    avatar: 'https://i.pravatar.cc/150?u=sarah',
  },
  {
    id: '2',
    name: 'Mark Thompson',
    role: 'Founder',
    company: 'UrbanGear D2C',
    quote: "The strategic depth and technical execution is rare. This wasn't just marketing; it was business growth.",
    avatar: 'https://i.pravatar.cc/150?u=mark',
  }
];

export const METRICS = [
  { label: 'Average ROI', value: '280%', icon: <TrendingUp className="w-5 h-5" /> },
  { label: 'Ad Spend Managed', value: '$12M+', icon: <BarChart3 className="w-5 h-5" /> },
  { label: 'Clients Served', value: '50+', icon: <Users className="w-5 h-5" /> },
  { label: 'Revenue Generated', value: '$85M', icon: <Award className="w-5 h-5" /> },
];

export const LOGOS = [
  'Google', 'Shopify', 'Meta', 'Hubspot', 'Notion', 'Intercom'
];
