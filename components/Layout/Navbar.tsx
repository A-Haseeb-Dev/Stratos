
import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../../constants';
import { Menu, X, Mail, ArrowRight, Linkedin, Twitter } from 'lucide-react';
import gsap from 'gsap';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        navRef.current?.classList.add('bg-[#0a0a0a]/80', 'backdrop-blur-xl', 'py-4', 'border-b', 'border-white/10');
        navRef.current?.classList.remove('py-6');
      } else {
        navRef.current?.classList.remove('bg-[#0a0a0a]/80', 'backdrop-blur-xl', 'py-4', 'border-b', 'border-white/10');
        navRef.current?.classList.add('py-6');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const tl = gsap.timeline();
      tl.to(menuRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power4.out',
      });
      tl.fromTo(
        '.mobile-nav-link',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'power2.out' },
        '-=0.3'
      );
      tl.fromTo(
        '.mobile-menu-footer',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4 },
        '-=0.2'
      );
    } else {
      document.body.style.overflow = '';
      gsap.to(menuRef.current, {
        y: '-100%',
        opacity: 0,
        duration: 0.5,
        ease: 'power4.in',
      });
    }
  }, [isOpen]);

  // Close menu on navigation
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav 
      ref={navRef}
      className="fixed top-0 left-0 w-full z-[100] transition-all duration-500 py-6 px-6 md:px-12 flex justify-between items-center"
    >
      <Link to="/" className="text-xl md:text-2xl font-black tracking-tighter flex items-center gap-2 z-[110]">
        <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white">S</div>
        <span className="text-white">STRATOS</span>
      </Link>
      
      {/* Desktop Menu */}
      <div className="hidden lg:flex items-center gap-10">
        {NAV_ITEMS.map((item) => (
          <Link 
            key={item.href} 
            to={item.href}
            className={`text-[13px] font-bold uppercase tracking-[0.15em] transition-all relative group ${
              location.pathname === item.href ? 'text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            {item.label}
            <span className={`absolute -bottom-1.5 left-0 h-[2px] bg-blue-500 transition-all duration-300 ${
              location.pathname === item.href ? 'w-full' : 'w-0 group-hover:w-full'
            }`}></span>
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <Link 
          to="/contact" 
          className="hidden sm:inline-flex px-7 py-3 rounded-full bg-white text-black text-xs font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-blue-500/5"
        >
          Book Strategy Call
        </Link>

        {/* Mobile Toggle Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden z-[110] relative w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
        </button>
      </div>

      {/* Professional Mobile Menu Overlay */}
      <div 
        ref={menuRef}
        className="fixed inset-0 bg-[#0a0a0a] z-[100] lg:hidden flex flex-col opacity-0 translate-y-[-100%] transition-none"
        style={{ height: '100vh' }}
      >
        <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-20">
          <div className="absolute top-[-10%] right-[-10%] w-[80vw] h-[80vw] bg-blue-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-emerald-600/10 rounded-full blur-[100px]" />
        </div>

        <div className="flex-grow flex flex-col justify-center px-8 pt-24 pb-12 overflow-y-auto">
          <div ref={linksRef} className="flex flex-col space-y-6 mb-12">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-600 mb-2 mobile-nav-link">Navigation</span>
            {NAV_ITEMS.map((item) => (
              <Link 
                key={item.href} 
                to={item.href}
                className={`mobile-nav-link text-4xl font-black tracking-tighter flex items-center justify-between group ${
                  location.pathname === item.href ? 'text-blue-500' : 'text-white'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
                <ArrowRight className={`w-6 h-6 transition-transform opacity-0 group-hover:opacity-100 ${location.pathname === item.href ? 'opacity-100 text-blue-500' : ''}`} />
              </Link>
            ))}
            <Link 
              to="/contact" 
              className="mobile-nav-link text-4xl font-black tracking-tighter text-white hover:text-blue-500 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </div>

          <div className="mobile-menu-footer mt-auto pt-8 border-t border-white/10 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-600">Quick Contact</span>
              <a href="mailto:hello@stratos.growth" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-bold">hello@stratos.growth</span>
              </a>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex gap-6">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-all">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-all">
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
              <Link 
                to="/contact" 
                onClick={() => setIsOpen(false)}
                className="px-6 py-3 rounded-full bg-blue-600 text-white text-xs font-black uppercase tracking-widest shadow-lg shadow-blue-600/20"
              >
                Book Call
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
