import React from 'react';

const emailPackages = [
  {
    name: 'Mail Lite',
    description: '5GB mailbox with professional email, calendar, and collaboration tools.',
    priceUSD: 2.04,
    priceBWP: 28.50,
    unit: '/ user / month'
  },
  {
    name: 'Mail Promo',
    description: '10GB mailbox with enhanced collaboration and business email features.',
    priceUSD: 2.60,
    priceBWP: 36.48,
    unit: '/ user / month'
  },
  {
    name: 'Mail Premium',
    description: '50GB mailbox, archival, eDiscovery, and advanced email protection.',
    priceUSD: 5.86,
    priceBWP: 82.00,
    unit: '/ user / month'
  },
  {
    name: 'GSuite Business Starter',
    description: 'Google Workspace email, storage, and productivity tools for teams.',
    priceUSD: 10.57,
    priceBWP: 148,
    unit: '/ user / month'
  }
];

export default function Emails() {
  return (
    <div className="bg-[#051024] py-20 px-4 sm:px-6 lg:px-8 text-white min-h-[calc(100vh-6rem)]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4 tracking-tight">Email Packages</h1>
          <p className="text-xl text-blue-200/80 max-w-2xl">
            Professional business email solutions to enhance communication and collaboration.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {emailPackages.map((plan, idx) => (
            <div key={idx} className="bg-[#0f1c3f] border border-[#1e2f5d] rounded-2xl p-10 flex flex-col hover:border-blue-500 transition-colors">
              <h4 className="text-2xl font-bold mb-4">{plan.name}</h4>
              <p className="text-base text-gray-300 mb-8 flex-grow">{plan.description}</p>
              
              <div className="mt-auto">
                <div className="flex items-end gap-2 mb-2">
                  <div className="text-4xl font-bold">${plan.priceUSD.toFixed(2)}</div>
                  <div className="text-gray-400 mb-1">/ P{plan.priceBWP.toFixed(2)}</div>
                </div>
                <div className="text-sm font-semibold text-blue-400 uppercase tracking-wider">{plan.unit}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
