import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    q: 'What platforms do you use for eCommerce?',
    a: 'We primarily build on WordPress using WooCommerce for most businesses, but we also develop on Magento and Shopify depending on your scale and technical requirements.'
  },
  {
    q: 'Can you integrate local payment gateways in Botswana?',
    a: 'Yes, we integrate with local mobile money providers and African payment gateways like DPO Group, PayFast, and others that support BWP transactions.'
  },
  {
    q: 'Do you help with initial product upload?',
    a: 'We typically upload an initial batch of products (up to 20-50 depending on the package) and provide training so you and your team can easily manage and add unlimited products in the future.'
  },
  {
    q: 'Is my eCommerce site secure?',
    a: 'Absolutely. Security is our top priority. All our eCommerce sites come with SSL certificates, secure payment gateways, and hardened server configurations to protect your customers\' data.'
  }
];

export default function ECommerceFAQs() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="bg-[#051024] py-20 px-4 sm:px-6 lg:px-8 text-white min-h-[calc(100vh-6rem)]">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-5xl font-bold mb-4 tracking-tight text-center">eCommerce FAQs</h1>
        <p className="text-xl text-blue-200/80 text-center mb-12">
          Frequently asked questions about building your online store.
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
