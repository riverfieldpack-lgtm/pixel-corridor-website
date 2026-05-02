import React from 'react';

export default function ECommerceMarketplace() {
  return (
    <div className="bg-[#051024] py-20 px-4 sm:px-6 lg:px-8 text-white min-h-[calc(100vh-6rem)]">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center h-[50vh]">
        <h1 className="text-5xl font-bold mb-4 tracking-tight">Online Marketplace</h1>
        <p className="text-xl text-blue-200/80 max-w-2xl mb-8">
          Build a robust multi-vendor marketplace where different sellers can list their products, 
          manage their own inventories, and earn commissions. Detailed packages coming soon.
        </p>
        <button className="bg-gradient-to-b from-blue-600 to-blue-800 text-white px-8 py-2.5 rounded font-semibold text-sm hover:opacity-90 transition-opacity">
          Contact Us for Details
        </button>
      </div>
    </div>
  );
}
