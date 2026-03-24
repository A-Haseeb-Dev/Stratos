
import React from 'react';
import LeadMagnet from './components/LeadMagnet';
import { SectionHeading } from './components/SectionHeading';
import { Mail, Calendar, MapPin } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="pt-32 bg-[#0a0a0a] animate-in">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge="Consultation"
          title="Scale Your Brand"
          subtitle="Ready to build a predictable growth engine? Book a 30-minute strategy call to audit your ecosystem."
          centered
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 pb-20">
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl font-black mb-8 leading-tight">Let's Talk Numbers.</h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Whether you're looking for a full growth audit or a specific performance partner, the first step is a conversation.
              </p>
            </div>
            
            <div className="space-y-6">
              {[
                { icon: <Mail />, label: "Email Me", val: "hello@stratos.growth" },
                { icon: <Calendar />, label: "Book Directly", val: "calendly.com/stratos" },
                { icon: <MapPin />, label: "Based In", val: "Remote / London, UK" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">{item.label}</div>
                    <div className="text-lg font-bold">{item.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="glass-card p-10 rounded-3xl border-blue-500/20">
             <LeadMagnet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
