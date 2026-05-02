import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    q: 'How long does a website build take?',
    a: 'Typically, our standard business websites take between 2 to 4 weeks from initiation to launch. More complex projects with advanced functionality may take 6 to 8 weeks depending on the requirements.'
  },
  {
    q: 'Will my website be mobile-friendly?',
    a: 'Absolutely. Every website we build is 100% responsive, meaning it will look and function perfectly on smartphones, tablets, and desktop computers.'
  },
  {
    q: 'Do you provide hosting and domains?',
    a: 'Yes, we offer complete end-to-end solutions. We can handle domain registration and host your website on our fast, secure servers so you don\'t have to worry about the technical details.'
  },
  {
    q: 'What if I need updates after the website goes live?',
    a: 'We offer Website Maintenance packages to handle ongoing software updates, backups, and security monitoring. Alternatively, if your package includes a CMS, we provide training so you run basic edits and publish content yourself.'
  },
  {
    q: 'Are there any hidden costs?',
    a: 'No. We believe in complete transparency. Our proposals explicitly outline all one-time design costs and any recurring costs (like hosting or ongoing digital marketing components).'
  }
];

export default function WebsiteFAQs() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="bg-[#051024] py-20 px-4 sm:px-6 lg:px-8 text-white min-h-[calc(100vh-6rem)]">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-5xl font-bold mb-4 tracking-tight text-center">Website Design FAQs</h1>
        <p className="text-xl text-blue-200/80 text-center mb-12">
          Frequently asked questions about our process, services, and policies.
        </p>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-[#0f1c3f] border border-[#1e2f5d] rounded-xl overflow-hidden transition-all">
              <button 
                className="w-full px-6 py-4 flex justify-between items-center bg-[#0f1c3f] hover:bg-[#152343] transition-colors focus:outline-none"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <span className="font-bold text-left">{faq.q}</span>
                {openIdx === idx ? <ChevronUp size={20} className="text-blue-400 flex-shrink-0 ml-4" /> : <ChevronDown size={20} className="text-blue-400 flex-shrink-0 ml-4" />}
              </button>
              {openIdx === idx && (
                <div className="px-6 pb-5 pt-1 text-gray-300 text-sm leading-relaxed border-t border-[#1e2f5d]">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
