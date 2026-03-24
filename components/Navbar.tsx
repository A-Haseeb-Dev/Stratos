
import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../constants';

const Navbar: React.FC = () => {
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        navRef.current?.classList.add('bg-[#0a0a0a]/80', 'backdrop-blur-md', 'py-4', 'border-b', 'border-white/5');
        navRef.current?.classList.remove('py-6');
      } else {
        navRef.current?.classList.remove('bg-[#0a0a0a]/80', 'backdrop-blur-md', 'py-4', 'border-b', 'border-white/5');
        navRef.current?.classList.add('py-6');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      ref={navRef}
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300 py-6 px-6 md:px-12 flex justify-between items-center"
    >
      <Link to="/" className="text-2xl font-black tracking-tighter flex items-center gap-2">
        <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white">S</div>
        <span>STRATOS</span>
      </Link>
      
      <div className="hidden md:flex items-center gap-8">
        {NAV_ITEMS.map((item) => (
          <Link 
            key={item.href} 
            to={item.href}
            className={`text-sm font-medium transition-all relative group ${
              location.pathname === item.href ? 'text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            {item.label}
            <span className={`absolute -bottom-1 left-0 h-0.5 bg-blue-500 transition-all duration-300 ${
              location.pathname === item.href ? 'w-full' : 'w-0 group-hover:w-full'
            }`}></span>
          </Link>
        ))}
      </div>

      <Link 
        to="/contact" 
        className="px-6 py-2.5 rounded-full bg-white text-black text-sm font-bold hover:bg-blue-600 hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-white/5"
      >
        Book Strategy Call
      </Link>
    </nav>
  );
};

export default Navbar;
