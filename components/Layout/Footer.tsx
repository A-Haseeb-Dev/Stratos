
import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Instagram, Mail, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 border-t border-white/5 mt-20">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <Link to="/" className="text-3xl font-black tracking-tighter flex items-center gap-2 mb-12">
          <div className="w-10 h-10 rounded bg-blue-600 flex items-center justify-center text-white text-xl">S</div>
          <span>STRATOS</span>
        </Link>

        <div className="flex gap-10 mb-16">
          <a href="#" className="text-gray-500 hover:text-white transition-colors"><Linkedin /></a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter /></a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors"><Instagram /></a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors"><Mail /></a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors"><Github /></a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center md:text-left w-full mb-16">
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-white mb-6">Expertise</h4>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li><Link to="/services" className="hover:text-blue-500">SaaS Growth</Link></li>
              <li><Link to="/services" className="hover:text-blue-500">D2C Scale</Link></li>
              <li><Link to="/services" className="hover:text-blue-500">B2B Lead Gen</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-white mb-6">Company</h4>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li><Link to="/about" className="hover:text-blue-500">About Stratos</Link></li>
              <li><Link to="/case-studies" className="hover:text-blue-500">Case Studies</Link></li>
              <li><Link to="/process" className="hover:text-blue-500">Methodology</Link></li>
            </ul>
          </div>
          <div className="col-span-2">
            <h4 className="text-xs font-black uppercase tracking-widest text-white mb-6">Manifesto</h4>
            <p className="text-gray-500 text-sm italic max-w-sm">
              "To bridge the gap between human desire and brand value through the lens of performance and data."
            </p>
          </div>
        </div>

        <div className="w-full pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-gray-600 uppercase font-bold tracking-[0.2em]">© 2024 Stratos Growth. All rights reserved.</p>
          <div className="flex gap-8 text-[10px] text-gray-600 uppercase font-bold tracking-[0.2em]">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
