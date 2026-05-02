import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[500px] flex items-center">
        {/* Background Image & Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80")' }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#172554]/95 via-[#1e3a8a]/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold text-white mb-2 tracking-tight">
              Websites & Business Systems
            </h1>
            <h2 className="text-5xl font-light text-blue-200/80 mb-6">
              Built for Growth
            </h2>
            <p className="text-xl text-white font-medium mb-10">
              Smart Solutions for Your Business Success
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/websites" className="bg-gradient-to-b from-blue-500 to-blue-700 hover:from-blue-400 hover:to-blue-600 text-white px-8 py-3.5 rounded shadow-lg font-semibold text-lg transition-all border border-blue-400/30 text-center">
                Start Your Website
              </Link>
              <Link to="/systems" className="bg-gradient-to-b from-orange-400 to-orange-500 hover:from-orange-300 hover:to-orange-400 text-white px-8 py-3.5 rounded shadow-lg font-semibold text-lg transition-all border border-orange-300/30 text-center">
                Explore Systems
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Cards Section */}
      <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Websites */}
          <div className="bg-white rounded shadow-xl shadow-slate-200/50 p-10 flex flex-col items-center text-center border border-slate-100">
            <div className="mb-6 h-20 flex items-center justify-center">
              {/* Custom SVG for Monitor + Tablet */}
              <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="15" y="25" width="55" height="40" rx="2" stroke="#223a66" strokeWidth="3" fill="white"/>
                <rect x="20" y="30" width="45" height="30" fill="#e0e7ff"/>
                <path d="M30 65 L40 75 L45 75 L55 65" stroke="#223a66" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <rect x="25" y="75" width="35" height="4" fill="#223a66"/>
                <rect x="60" y="45" width="25" height="35" rx="3" stroke="#f59e0b" strokeWidth="3" fill="white"/>
                <rect x="63" y="50" width="19" height="25" fill="#fef3c7"/>
                <circle cx="72.5" cy="77" r="1.5" fill="#f59e0b"/>
                <line x1="25" y1="40" x2="60" y2="40" stroke="#8cb4d6" strokeWidth="2" strokeDasharray="4 2"/>
                <line x1="68" y1="58" x2="77" y2="58" stroke="#fcd34d" strokeWidth="2"/>
                <line x1="68" y1="63" x2="77" y2="63" stroke="#fcd34d" strokeWidth="2"/>
                <line x1="68" y1="68" x2="73" y2="68" stroke="#fcd34d" strokeWidth="2"/>
              </svg>
            </div>
            <h3 className="text-[#1e3a8a] text-xl font-bold mb-3">Professional Websites</h3>
            <p className="text-slate-600 mb-8 flex-grow">Custom Business & E-Commerce Sites</p>
            <Link to="/websites" className="bg-gradient-to-b from-blue-600 to-blue-800 text-white px-8 py-2.5 rounded font-semibold text-sm w-40 hover:opacity-90 transition-opacity whitespace-nowrap block text-center">
              Learn More
            </Link>
          </div>

          {/* Card 2: Systems */}
          <div className="bg-white rounded shadow-xl shadow-slate-200/50 p-10 flex flex-col items-center text-center border border-slate-100">
            <div className="mb-6 h-20 flex items-center justify-center">
              {/* Custom SVG for Gears */}
              <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Gear 1 (Orange) */}
                <circle cx="40" cy="45" r="14" stroke="#f59e0b" strokeWidth="3" fill="white"/>
                <circle cx="40" cy="45" r="5" fill="#f59e0b"/>
                <path d="M40 25 V31 M40 59 V65 M20 45 H26 M54 45 H60 M26 31 L30 35 M50 55 L54 59 M26 59 L30 55 M50 35 L54 31" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round"/>
                
                {/* Gear 2 (Dark Blue) */}
                <circle cx="65" cy="35" r="10" stroke="#223a66" strokeWidth="3" fill="white"/>
                <circle cx="65" cy="35" r="3" fill="#223a66"/>
                <path d="M65 21 V25 M65 45 V49 M51 35 H55 M75 35 H79 M55 25 L58 28 M72 42 L75 45 M55 45 L58 42 M72 25 L75 28" stroke="#223a66" strokeWidth="3" strokeLinecap="round"/>
                
                {/* Gear 3 (Light Blue) */}
                <circle cx="58" cy="65" r="8" stroke="#60a5fa" strokeWidth="3" fill="white"/>
                <circle cx="58" cy="65" r="2" fill="#60a5fa"/>
                <path d="M58 53 V57 M58 73 V77 M46 65 H50 M66 65 H70 M50 57 L52 59 M64 71 L66 73 M50 73 L52 71 M64 57 L66 59" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </div>
            <h3 className="text-[#1e3a8a] text-xl font-bold mb-3">ERP & CRM Systems</h3>
            <p className="text-slate-600 mb-8 flex-grow">Streamline & Optimize Your Operations</p>
            <Link to="/systems" className="bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-2.5 rounded font-semibold text-sm w-40 hover:opacity-90 transition-opacity whitespace-nowrap block text-center">
              Learn More
            </Link>
          </div>

          {/* Card 3: Digital Services */}
          <div className="bg-white rounded shadow-xl shadow-slate-200/50 p-10 flex flex-col items-center text-center border border-slate-100">
            <div className="mb-6 h-20 flex items-center justify-center">
              {/* Custom SVG for Magnifying Glass over Chart */}
              <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="30" width="50" height="35" rx="2" stroke="#223a66" strokeWidth="3" fill="white"/>
                <rect x="30" y="35" width="40" height="25" fill="#f1f5f9"/>
                {/* Chart bars */}
                <rect x="35" y="50" width="6" height="10" fill="#f59e0b"/>
                <rect x="45" y="42" width="6" height="18" fill="#60a5fa"/>
                <rect x="55" y="46" width="6" height="14" fill="#34d399"/>
                <path d="M40 65 L45 72 L55 72 L60 65" stroke="#223a66" strokeWidth="3" strokeLinecap="round"/>
                {/* Magnifying Glass */}
                <circle cx="35" cy="40" r="12" stroke="#223a66" strokeWidth="3" fill="white"/>
                <circle cx="35" cy="40" r="8" fill="#e0e7ff" opacity="0.8"/>
                <line x1="26" y1="49" x2="18" y2="57" stroke="#223a66" strokeWidth="4" strokeLinecap="round"/>
                <path d="M30 38 A 5 5 0 0 1 37 35" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <h3 className="text-[#1e3a8a] text-xl font-bold mb-3">SEO Services</h3>
            <p className="text-slate-600 mb-8 flex-grow">Search Engine Optimization</p>
            <Link to="/seo" className="bg-gradient-to-b from-blue-600 to-blue-800 text-white px-8 py-2.5 rounded font-semibold text-sm w-40 hover:opacity-90 transition-opacity whitespace-nowrap block text-center">
              Learn More
            </Link>
          </div>

        </div>
      </section>

      {/* Action Section */}
      <section className="py-20 text-center flex-grow flex flex-col justify-center">
        <h2 className="text-[#1e3a8a] text-3xl font-bold mb-3">Our Work</h2>
        <p className="text-[#1e3a8a] text-xl mb-8">Ready to Boost Your Business?</p>
        <div>
          <button className="inline-flex items-center justify-center space-x-2 bg-gradient-to-b from-blue-600 to-blue-800 hover:from-blue-500 hover:to-blue-700 text-white px-6 py-3 rounded shadow-lg font-semibold text-lg transition-all">
            <span>Contact Us</span>
            <ChevronDown size={18} />
          </button>
        </div>
      </section>
    </>
  );
}
