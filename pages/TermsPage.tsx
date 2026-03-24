
import React from 'react';
import { SectionHeading } from '../components/Shared/SectionHeading';
import LeadMagnet from '../components/Widgets/LeadMagnet';

const TermsPage: React.FC = () => {
  return (
    <div className="pt-24 md:pt-40 bg-[#0a0a0a] animate-in min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeading 
          badge="Legal"
          title="Terms of Service"
          subtitle="The professional framework governing our partnership and the use of our growth methodologies."
          centered
        />
        
        <div className="max-w-4xl mx-auto mb-24">
          <div className="glass-card p-8 md:p-16 rounded-[40px] border-white/5 space-y-12 text-gray-400">
            <section>
              <h3 className="text-2xl font-black text-white mb-6">1. Agreement to Terms</h3>
              <p className="leading-relaxed">
                By accessing this website, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.
              </p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-white mb-6">2. Use License</h3>
              <p className="leading-relaxed mb-4">
                Permission is granted to temporarily view the materials (information or software) on Stratos' website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc pl-6 space-y-3">
                <li>Modify or copy the materials.</li>
                <li>Use the materials for any commercial purpose.</li>
                <li>Attempt to decompile or reverse engineer any software contained on the website.</li>
                <li>Remove any copyright or other proprietary notations from the materials.</li>
              </ul>
            </section>

            <section>
              <h3 className="text-2xl font-black text-white mb-6">3. Disclaimer</h3>
              <p className="leading-relaxed">
                The materials on Stratos' website are provided on an 'as is' basis. Stratos makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-white mb-6">4. Limitations</h3>
              <p className="leading-relaxed">
                In no event shall Stratos or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Stratos' website.
              </p>
            </section>

            <div className="pt-12 border-t border-white/10 text-xs uppercase tracking-widest font-bold">
              Version: 1.0.2 | Oct 2024
            </div>
          </div>
        </div>
      </div>
      <LeadMagnet />
    </div>
  );
};

export default TermsPage;
