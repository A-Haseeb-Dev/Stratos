
import React, { useEffect, useRef, useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Hero from './components/Widgets/Hero';
import TrustSignals from './components/Widgets/TrustSignals';
import Services from './components/Widgets/Services';
import CaseStudies from './components/Widgets/CaseStudies';
import Process from './components/Widgets/Process';
import About from './components/Widgets/About';
import Testimonials from './components/Widgets/Testimonials';
import LeadMagnet from './components/Widgets/LeadMagnet';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import { SectionHeading } from './components/Shared/SectionHeading';
import Preloader from './components/Shared/Preloader';
import { CheckCircle, BarChart, Rocket, Shield, Globe, Mail, Calendar, MapPin, Zap, Users, TrendingUp } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// --- Philosophy Section with GSAP Reveal ---
const Philosophy = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.refresh();

      gsap.fromTo('.philosophy-content', 
        {
          y: 50,
          opacity: 0,
          scale: 0.95,
        },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
          },
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.5,
          ease: 'power4.out',
          overwrite: true
        }
      );
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="py-16 md:py-32 bg-[#0d0d0d] px-4">
      <div className="max-w-7xl mx-auto flex flex-col items-center philosophy-content">
         <p className="text-gray-500 text-[10px] md:text-xs font-black uppercase tracking-[0.5em] mb-12 md:mb-20 opacity-50">The Stratos Doctrine</p>
         <div className="glass-card p-10 md:p-24 rounded-[40px] md:rounded-[80px] text-center max-w-5xl border border-blue-500/10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-600/50 to-transparent" />
            <h2 className="text-2xl md:text-5xl lg:text-6xl font-[950] mb-10 md:mb-14 italic leading-[1.1] tracking-tight text-white/90">
              "Sustainable growth is not an anomaly. It's the inevitable result of a <span className="text-blue-500">systematic engine</span> optimized for real human behavior."
            </h2>
            <div className="w-20 h-2 bg-blue-600 mx-auto rounded-full shadow-[0_0_20px_rgba(37,99,235,0.5)]"></div>
         </div>
      </div>
    </div>
  );
};

// --- Responsive Home Page ---
const HomePage = () => (
  <div className="animate-in">
    <Hero />
    <TrustSignals />
    <Services />
    <Philosophy />
    <CaseStudies />
    <Process />
    <About />
    <Testimonials />
    <LeadMagnet />
  </div>
);

// --- Responsive Services Page ---
const ServicesPage = () => (
  <div className="pt-24 md:pt-40 bg-[#0a0a0a] animate-in min-h-screen">
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <SectionHeading 
        badge="Performance Hub"
        title="Revenue Engines"
        subtitle="We build multi-channel ecosystems designed to capture latent demand and engineer desire at scale."
        centered
      />
      <Services />
      
      <section className="py-20 md:py-32 border-t border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-[900] mb-8 md:mb-10 leading-[1.05] tracking-tight text-white">Beyond Impressions: <br /><span className="text-blue-500 italic">Predictable</span> Scale.</h2>
            <p className="text-gray-400 text-base md:text-xl mb-10 md:mb-12 leading-relaxed">
              We focus on the unit economics that dictate your survival. CAC, LTV, ROAS, and contribution margin are our North Stars. Our framework is built for founders who demand precision over vanity.
            </p>
            
            <div className="space-y-6 md:space-y-10">
              {[
                { title: "Neuro-Optimized Creative", desc: "Interrupting the scroll with visual hooks designed using behavioral psychology triggers." },
                { title: "Algorithmic Funnel Mapping", desc: "Removing millisecond-level friction points between the first click and the final acquisition." },
                { title: "LTV Optimization Flywheels", desc: "Deploying automated retention systems that transform customers into high-value evangelists." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 md:gap-6 group">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-500 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                    <CheckCircle className="w-6 h-6 md:w-7 md:h-7" />
                  </div>
                  <div>
                    <h4 className="font-black text-white text-lg md:text-2xl mb-1.5">{item.title}</h4>
                    <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-lg">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8 lg:perspective-1000">
            {[
              { icon: <BarChart className="text-blue-500 w-8 h-8" />, val: "+137%", label: "Avg. Conv. Lift" },
              { icon: <Rocket className="text-emerald-500 w-8 h-8" />, val: "4.2x", label: "Median ROAS" },
              { icon: <Shield className="text-purple-500 w-8 h-8" />, val: "$12M+", label: "Managed Spend" },
              { icon: <Globe className="text-rose-500 w-8 h-8" />, val: "15+", label: "Active Markets" }
            ].map((card, i) => (
              <div key={i} className={`glass-card p-10 md:p-12 rounded-[40px] flex flex-col items-center text-center group hover:translate-y-[-10px] hover:border-blue-500/30 transition-all duration-700 ${i % 2 !== 0 && window.innerWidth > 640 ? 'sm:translate-y-16' : ''}`}>
                <div className="mb-6 md:mb-8 group-hover:scale-110 transition-transform duration-500">{card.icon}</div>
                <div className="text-4xl md:text-6xl font-black mb-3 tracking-tighter text-white">{card.val}</div>
                <div className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] text-gray-500 font-black">{card.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
    <LeadMagnet />
  </div>
);

// --- Responsive Case Studies Page ---
const CaseStudiesPage = () => (
  <div className="pt-24 md:pt-40 bg-[#0a0a0a] animate-in min-h-screen">
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <SectionHeading 
        badge="Evidence Base"
        title="Battle-Tested Growth"
        subtitle="Numbers don't lie. Browse the data-backed strategies that have scaled brands into market leaders."
        centered
      />
      <CaseStudies />
      
      <section className="py-20 md:py-32 bg-[#0d0d0d] rounded-[40px] md:rounded-[80px] border border-white/10 mb-24 px-6 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/5 rounded-full blur-[100px]" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-black mb-8 md:mb-12 tracking-tight text-white">The Stratos Performance Guarantee</h2>
          <p className="text-gray-400 text-base md:text-xl mb-16 md:mb-24 leading-relaxed mx-auto max-w-3xl">
            We don't offer generic services. We offer precision outcomes. Every case study above originated from an audit that identified a clear ROI potential.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
            <div className="p-10 md:p-16 glass-card rounded-[40px] border-white/5 group hover:border-blue-500/20 transition-all">
              <div className="text-5xl md:text-8xl font-black text-blue-500 mb-4 tracking-tighter group-hover:scale-105 transition-transform duration-500">94%</div>
              <div className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-gray-500">Long-Term Client Retention</div>
            </div>
            <div className="p-10 md:p-16 glass-card rounded-[40px] border-white/5 group hover:border-emerald-500/20 transition-all">
              <div className="text-5xl md:text-8xl font-black text-emerald-500 mb-4 tracking-tighter group-hover:scale-105 transition-transform duration-500">280%</div>
              <div className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-gray-500">Average Annual Growth Rate</div>
            </div>
          </div>
        </div>
      </section>
    </div>
    <LeadMagnet />
  </div>
);

// --- Responsive About Page ---
const AboutPage = () => (
  <div className="pt-24 md:pt-40 bg-[#0a0a0a] animate-in min-h-screen">
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <SectionHeading 
        badge="The Brain Trust"
        title="Growth Architects"
        subtitle="A performance-first collective dedicated to scaling the next generation of global industry leaders."
        centered
      />
      <About />
      
      <section className="py-24 md:py-40 border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20">
          {[
            { icon: <Zap className="w-8 h-8" />, title: "Relentless Focus", desc: "In a world drowning in noise, we focus on the single metric that matters most: Net Contribution Margin." },
            { icon: <Users className="w-8 h-8" />, title: "Embedded Partners", desc: "We don't act as a distant vendor. We integrate as your internal Growth & Performance Department." },
            { icon: <TrendingUp className="w-8 h-8" />, title: "Continuous R&D", desc: "We reinvest 15% of our revenue into testing emerging channels and AI-driven creative frameworks." }
          ].map((item, i) => (
            <div key={i} className="group">
              <div className="w-16 h-16 rounded-[22px] bg-blue-600/10 border border-blue-500/10 flex items-center justify-center text-blue-500 mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-700 transform group-hover:rotate-[10deg]">
                {item.icon}
              </div>
              <h3 className="text-2xl md:text-3xl font-black mb-5 tracking-tight text-white">{item.title}</h3>
              <p className="text-gray-400 text-sm md:text-lg leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
    <LeadMagnet />
  </div>
);

// --- Responsive Process Page ---
const ProcessPage = () => (
  <div className="pt-24 md:pt-40 bg-[#0a0a0a] animate-in min-h-screen">
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <SectionHeading 
        badge="Our Framework"
        title="The Scale Protocol"
        subtitle="A battle-tested 4-phase system designed to eliminate guessing and engineer predictable revenue scale."
        centered
      />
      <Process />
      
      <section className="py-24 md:py-40 bg-[#0d0d0d] rounded-[40px] md:rounded-[80px] border border-white/10 mb-24 px-8 relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10">
          <h2 className="text-3xl md:text-5xl font-black mb-16 md:mb-24 text-center tracking-tight text-white">Scaling Intelligence FAQ</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-14">
            {[
              { q: "How soon do we launch?", a: "Typically 14 days from kick-off to 'live'. Our Phase 1 Audit happens within the first 48 hours to find low-hanging fruit." },
              { q: "Do you handle creative production?", a: "Yes, our embedded studio produces neuro-optimized static and video content tailored for each platform's algorithm." },
              { q: "What is your minimum budget?", a: "We partner with brands spending $10k+ monthly who have proven product-market fit and are ready for aggressive expansion." },
              { q: "Are we tied into long contracts?", a: "We operate on 90-day growth sprints. Our performance earns the right to the next sprint. No long-term handcuffs." }
            ].map((faq, i) => (
              <div key={i} className="p-10 glass-card rounded-[32px] border-white/5 group hover:border-blue-500/30 transition-all duration-500">
                <h4 className="font-black text-white mb-5 text-xl">Q: {faq.q}</h4>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
    <LeadMagnet />
  </div>
);

// --- Responsive Contact Page ---
const ContactPage = () => (
  <div className="pt-24 md:pt-40 bg-[#0a0a0a] animate-in min-h-screen">
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <SectionHeading 
        badge="Apply for Audit"
        title="Start Your Sprint"
        subtitle="Book a high-level growth audit with our senior strategists to unlock your next revenue milestone."
        centered
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 pb-24">
        <div className="space-y-12 md:space-y-20">
          <div>
            <h2 className="text-4xl md:text-6xl font-[950] mb-8 md:mb-10 leading-[1] tracking-tight text-white">Let's Talk <br /><span className="text-blue-500">Revenue.</span></h2>
            <p className="text-gray-400 text-base md:text-xl leading-relaxed max-w-xl">
              We only accept 2 new partners per month to ensure deep focus. Inquire today to see if your brand qualifies for our next growth sprint.
            </p>
          </div>
          
          <div className="space-y-8 md:space-y-12">
            {[
              { icon: <Mail className="w-6 h-6 md:w-8 h-8" />, label: "Strategy HQ", val: "hello@stratos.growth" },
              { icon: <Calendar className="w-6 h-6 md:w-8 h-8" />, label: "Instant Booking", val: "calendly.com/stratos/growth" },
              { icon: <MapPin className="w-6 h-6 md:w-8 h-8" />, label: "Base Operations", val: "London / Distributed Globally" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-6 md:gap-8 group">
                <div className="w-14 h-14 md:w-20 md:h-20 rounded-[22px] bg-white/5 border border-white/10 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-700">
                  {item.icon}
                </div>
                <div>
                  <div className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] text-gray-600 font-black mb-1.5">{item.label}</div>
                  <div className="text-lg md:text-2xl font-black text-white">{item.val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="glass-card p-8 md:p-14 rounded-[50px] border-blue-600/30 shadow-[0_20px_50px_rgba(59,130,246,0.1)] relative">
           <LeadMagnet />
        </div>
      </div>
    </div>
  </div>
);

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [loading]);

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      <Router>
        <ScrollToTop />
        <main className={`relative min-h-screen bg-[#0a0a0a] text-white transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
          <Navbar />
          
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
          </Routes>

          <Footer />

          {/* Floating Mobile Action Button */}
          <div className="fixed bottom-8 right-8 md:hidden z-[110]">
            <Link to="/contact" className="bg-blue-600 text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center border border-white/20 active:scale-90 transition-transform">
               <Calendar className="w-6 h-6" />
            </Link>
          </div>
        </main>
      </Router>
    </>
  );
}

export default App;
