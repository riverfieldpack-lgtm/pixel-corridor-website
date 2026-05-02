import React from 'react';
import { Check } from 'lucide-react';

const ecommercePlans = [
  {
    name: 'Basic Store',
    description: 'Perfect for small businesses starting their online selling journey.',
    features: [
      'Up to 50 products',
      'Standard payment gateways (PayPal, Stripe)',
      'Basic inventory management',
      'Mobile responsive design'
    ],
    priceUSD: 450,
    priceBWP: '6,200',
  },
  {
    name: 'Professional Store',
    description: 'Comprehensive e-commerce solution for growing online retailers.',
    features: [
      'Up to 500 products',
      'Advanced payment gateways & local integrations',
      'Advanced inventory & shipping rules',
      'Customer accounts & wishlists'
    ],
    priceUSD: 850,
    priceBWP: '11,500',
  },
  {
    name: 'Enterprise Commerce',
    description: 'High-performance scalable platform for large scale operations.',
    features: [
      'Unlimited products',
      'Multi-currency & multi-language',
      'ERP & CRM integrations',
      'Custom checkout experiences'
    ],
    priceUSD: 1500,
    priceBWP: '20,000',
  }
];

export default function ECommerce() {
  return (
    <div className="bg-[#051024] py-20 px-4 sm:px-6 lg:px-8 text-white min-h-[calc(100vh-6rem)]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4 tracking-tight">eCommerce Packages</h1>
          <p className="text-xl text-blue-200/80 max-w-2xl">
            Powerful, scalable online stores built to maximize your sales and streamline operations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ecommercePlans.map((plan, idx) => (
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
