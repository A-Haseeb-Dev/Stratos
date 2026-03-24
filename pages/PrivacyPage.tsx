
import React from 'react';
import { SectionHeading } from '../components/Shared/SectionHeading';
import LeadMagnet from '../components/Widgets/LeadMagnet';

const PrivacyPage: React.FC = () => {
  return (
    <div className="pt-24 md:pt-40 bg-[#0a0a0a] animate-in min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeading 
          badge="Compliance"
          title="Privacy Policy"
          subtitle="How we handle your data with the same precision and security we apply to your growth strategies."
          centered
        />
        
        <div className="max-w-4xl mx-auto mb-24">
          <div className="glass-card p-8 md:p-16 rounded-[40px] border-white/5 space-y-12 text-gray-400">
            <section>
              <h3 className="text-2xl font-black text-white mb-6">1. Data Collection</h3>
              <p className="leading-relaxed mb-4">
                We collect information that you provide directly to us, such as when you request an audit, book a strategy call, or subscribe to our newsletter. This includes your name, email address, website URL, and any other information you choose to provide.
              </p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-white mb-6">2. Use of Information</h3>
              <p className="leading-relaxed mb-4">
                The information we collect is used solely to:
              </p>
              <ul className="list-disc pl-6 space-y-3">
                <li>Provide, maintain, and improve our services.</li>
                <li>Analyze and perform the growth audits you request.</li>
                <li>Communicate with you about strategies, updates, and offers.</li>
                <li>Monitor and analyze trends, usage, and activities.</li>
              </ul>
            </section>

            <section>
              <h3 className="text-2xl font-black text-white mb-6">3. Data Security</h3>
              <p className="leading-relaxed mb-4">
                We implement a variety of security measures to maintain the safety of your personal information. Your data is contained behind secured networks and is only accessible by a limited number of persons who have special access rights to such systems.
              </p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-white mb-6">4. Third-Party Disclosure</h3>
              <p className="leading-relaxed">
                We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties. This does not include trusted third parties who assist us in operating our website or conducting our business, so long as those parties agree to keep this information confidential.
              </p>
            </section>

            <div className="pt-12 border-t border-white/10 text-xs uppercase tracking-widest font-bold">
              Last Updated: October 2024
            </div>
          </div>
        </div>
      </div>
      <LeadMagnet />
    </div>
  );
};

export default PrivacyPage;
