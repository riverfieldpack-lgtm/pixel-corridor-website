import React from 'react';
import { Check } from 'lucide-react';

const websitePlans = [
  {
    name: 'Launch Package',
    description: 'Perfect for businesses that need a clean, fast-loading introduction online.',
    features: [
      'Two polished pages for your services and contact information',
      '1GB of hosting provided',
      'Fully responsive mobile-ready design'
    ],
    priceUSD: 265,
    priceBWP: '3,612',
  },
  {
    name: 'Starter Package',
    description: 'An affordable small business bundle with four essential site pages.',
    features: [
      'Four static pages to present your business clearly',
      '1GB hosting with secure performance',
      'Optimized layout for every screen size'
    ],
    priceUSD: 415,
    priceBWP: '5,648',
  },
  {
    name: 'Growth Package',
    description: 'A managed website solution that makes it easy to keep your site content fresh.',
    features: [
      'Four editable pages powered by a CMS',
      'Unlimited page expansion using WordPress',
      '1GB hosting plus full launch support'
    ],
    priceUSD: 566,
    priceBWP: '7,685',
  }
];

export default function Websites() {
  return (
    <div className="bg-[#051024] py-20 px-4 sm:px-6 lg:px-8 text-white min-h-[calc(100vh-6rem)]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4 tracking-tight">Website Plans</h1>
          <p className="text-xl text-blue-200/80 max-w-2xl">
            From simple landing pages to full-featured business websites, find the perfect package for your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {websitePlans.map((plan, idx) => (
            <div key={idx} className="bg-[#0f1c3f] border border-[#1e2f5d] rounded-2xl p-8 flex flex-col hover:border-blue-500 transition-colors">
              <h4 className="text-xl font-bold mb-4">{plan.name}</h4>
              <p className="text-sm text-gray-300 mb-6 flex-grow">{plan.description}</p>
              
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start text-sm text-gray-200">
                    <Check size={16} className="text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6 border-t border-[#1e2f5d]">
                <div className="text-4xl font-bold mb-1">${plan.priceUSD}</div>
                <div className="text-sm text-gray-400">BWP {plan.priceBWP}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
