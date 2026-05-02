import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Mail, MapPin, Phone, LogIn, LayoutDashboard, ChevronDown } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function PublicLayout() {
  const { user, signIn } = useAuth();
  const location = useLocation();
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Helper to determine if a link is active
  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  const navLinkClass = (path: string) => 
    `font-semibold text-base transition-colors ${
      isActive(path) 
        ? 'text-[#1e3a8a] font-bold hover:text-blue-600' 
        : 'text-gray-600 hover:text-[#1e3a8a]'
    }`;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col">
      {/* Navigation */}
      <header className="bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            
            {/* Logo */}
            <Link to="/" className="flex items-center cursor-pointer space-x-3">
              <div className="flex flex-wrap w-8 h-8 gap-0.5">
                <div className="w-[15px] h-[15px] bg-[#89b4d8]"></div>
                <div className="w-[15px] h-[15px] bg-[#223a66]"></div>
                <div className="w-[15px] h-[15px] bg-[#223a66]"></div>
                <div className="w-[15px] h-[15px] bg-[#d1d5db]"></div>
              </div>
              <span className="font-bold text-2xl tracking-tight text-[#223a66] flex items-start">
                PIXEL CORRIDOR
                <span className="text-xs ml-0.5 mt-1">&reg;</span>
              </span>
            </Link>

            {/* Nav Links */}
            <nav className="hidden md:flex space-x-8 items-center">
              <Link to="/" className={navLinkClass('/')}>Home</Link>
              
              {/* Websites Dropdown */}
              <div className="relative group">
                <Link to="/websites" className={`flex items-center space-x-1 py-4 ${navLinkClass('/websites')}`}>
                  <span>Websites</span>
                  <ChevronDown size={16} className={`${isActive('/websites') ? 'text-[#1e3a8a]' : 'text-gray-600 group-hover:text-[#1e3a8a]'}`} />
                </Link>
                <div className="absolute left-0 top-full -mt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                  <div className="bg-white border border-gray-100 rounded-lg shadow-xl py-2 mt-1">
                    <Link to="/websites" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#1e3a8a] font-medium transition-colors">Web Design Packages</Link>
                    <Link to="/websites/maintenance" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#1e3a8a] font-medium transition-colors">Website Maintenance</Link>
                    <Link to="/websites/faqs" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#1e3a8a] font-medium transition-colors">Website Design FAQs</Link>
                  </div>
                </div>
              </div>

              {/* SEO Link */}
              <Link to="/seo" className={`flex w-fit ${navLinkClass('/seo')}`}>SEO</Link>

              {/* eCommerce Dropdown */}
              <div className="relative group">
                <Link to="/ecommerce" className={`flex items-center space-x-1 py-4 ${navLinkClass('/ecommerce')}`}>
                  <span>eCommerce</span>
                  <ChevronDown size={16} className={`${isActive('/ecommerce') ? 'text-[#1e3a8a]' : 'text-gray-600 group-hover:text-[#1e3a8a]'}`} />
                </Link>
                <div className="absolute left-0 top-full -mt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                  <div className="bg-white border border-gray-100 rounded-lg shadow-xl py-2 mt-1">
                    <Link to="/ecommerce" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#1e3a8a] font-medium transition-colors">Online Store</Link>
                    <Link to="/ecommerce/marketplace" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#1e3a8a] font-medium transition-colors">Online Marketplace</Link>
                    <Link to="/ecommerce/bookings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#1e3a8a] font-medium transition-colors">Bookings & Appointments</Link>
                    <Link to="/ecommerce/faqs" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#1e3a8a] font-medium transition-colors">eCommerce FAQs</Link>
                  </div>
                </div>
              </div>

              <Link to="/systems" className={navLinkClass('/systems')}>Systems</Link>
              <Link to="/hosting" className={navLinkClass('/hosting')}>Hosting</Link>
              <Link to="/emails" className={navLinkClass('/emails')}>Emails</Link>
              <a href="#" className="text-gray-600 hover:text-[#1e3a8a] font-semibold text-base transition-colors">Contact</a>
              
              <div className="ml-4 border-l border-gray-200 pl-4">
                {user ? (
                   <Link to="/dashboard" className="flex items-center space-x-2 bg-[#1e40af] hover:bg-[#1e3a8a] text-white px-4 py-2 rounded font-semibold text-sm transition-colors">
                     <LayoutDashboard size={16} />
                     <span>Portal</span>
                   </Link>
                ) : (
                   <button onClick={signIn} className="flex items-center space-x-2 border border-[#1e40af] text-[#1e40af] hover:bg-blue-50 px-4 py-2 rounded font-semibold text-sm transition-colors">
                     <LogIn size={16} />
                     <span>Client Login</span>
                   </button>
                )}
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>

      {/* Footer Info Row */}
      <footer className="w-full bg-slate-50 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-center md:space-x-16 items-center text-[#1e3a8a] font-medium text-base">
          <div className="flex items-center mb-4 md:mb-0">
            <Phone size={24} className="mr-3 fill-[#1e3a8a]" />
            <span className="text-slate-800">+267 123 4567</span>
          </div>
          <div className="flex items-center mb-4 md:mb-0">
            <div className="w-7 h-7 rounded-full bg-[#1e3a8a] flex items-center justify-center mr-3">
              <Mail size={14} className="text-white" strokeWidth={2.5} />
            </div>
            <span className="text-slate-800">info@pixelcorridor.com</span>
          </div>
          <div className="flex items-center">
            <MapPin size={24} className="mr-3 fill-[#1e3a8a] text-white" />
            <span className="text-slate-800">Gaborone, Botswana</span>
          </div>
        </div>
      </footer>

      {/* Floating Chat Widget Area */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start hidden sm:flex">
        {isChatOpen && (
          <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 mb-4 text-sm text-gray-700 relative">
            <span>Hi, want to talk to <strong>chatbot</strong> 🤖?</span>
            <button className="absolute top-1 right-1 text-gray-400 hover:text-gray-600" onClick={() => setIsChatOpen(false)}>
              &times;
            </button>
          </div>
        )}
        
        <button 
          className="w-14 h-14 bg-white border-2 border-gray-100 rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
          onClick={() => setIsChatOpen(!isChatOpen)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="#1e40af" strokeWidth="2" fill="white" />
            <path d="M12 2 A 10 10 0 0 1 22 12 L 12 12 Z" fill="#60a5fa" />
            <path d="M22 12 A 10 10 0 0 1 12 22 L 12 12 Z" fill="#34d399" />
            <path d="M12 22 A 10 10 0 0 1 2 12 L 12 12 Z" fill="#f43f5e" />
            <circle cx="12" cy="12" r="5" fill="white" />
            <circle cx="12" cy="12" r="2" fill="#1e40af" />
          </svg>
        </button>
      </div>
    </div>
  );
}
