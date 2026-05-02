import React from 'react';

const hostingPackages = [
  {
    name: 'Silver Hosting',
    description: '1GB storage, daily backups, and real-time malware scanning.',
    priceUSD: 175,
    priceBWP: '2,451',
  },
  {
    name: 'Gold Hosting',
    description: '2GB storage with secure hosting, backups, and monitoring.',
    priceUSD: 224,
    priceBWP: '3,135',
  },
  {
    name: 'Platinum Hosting',
    description: '4GB storage and advanced hosting protections for growing sites.',
    priceUSD: 287,
    priceBWP: '4,020',
  },
  {
    name: 'Diamond Hosting',
    description: '6GB storage with premium support, backups, and performance tools.',
    priceUSD: 367,
    priceBWP: '5,146',
  },
  {
    name: 'Diamond Plus Hosting',
    description: '10GB storage plus top-tier security and backup coverage.',
    priceUSD: 470,
    priceBWP: '6,590',
  }
];

export default function Hosting() {
  return (
    <div className="bg-[#051024] py-20 px-4 sm:px-6 lg:px-8 text-white min-h-[calc(100vh-6rem)]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4 tracking-tight">Hosting Packages</h1>
          <p className="text-xl text-blue-200/80 max-w-2xl">
            Reliable, secure, and fast hosting solutions to keep your business online 24/7.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hostingPackages.map((plan, idx) => (
            <div key={idx} className="bg-[#0f1c3f] border border-[#1e2f5d] rounded-2xl p-8 flex flex-col hover:border-blue-500 transition-colors">
              <h4 className="text-xl font-bold mb-4">{plan.name}</h4>
              <p className="text-sm text-gray-300 mb-8 flex-grow">{plan.description}</p>
              
              <div className="mt-auto">
                <div className="text-4xl font-bold mb-1">${plan.priceUSD}</div>
                <div className="text-sm text-gray-400">P{plan.priceBWP}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
