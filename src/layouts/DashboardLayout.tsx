import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LayoutDashboard, Users, FileText, CheckSquare, MessageSquare, LogOut, Settings } from 'lucide-react';

export default function DashboardLayout() {
  const { user, profile, logOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logOut();
    navigate('/');
  };

  const isAdmin = profile?.role === 'admin';

  const menuItems = isAdmin ? [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Pipeline', path: '/dashboard/pipeline', icon: <CheckSquare size={20} /> },
    { name: 'Projects', path: '/dashboard/projects', icon: <CheckSquare size={20} /> },
    { name: 'Clients', path: '/dashboard/clients', icon: <Users size={20} /> },
    { name: 'Invoices', path: '/dashboard/invoices', icon: <FileText size={20} /> },
    { name: 'Support', path: '/dashboard/support', icon: <MessageSquare size={20} /> },
  ] : [
    { name: 'My Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'My Projects', path: '/dashboard/projects', icon: <CheckSquare size={20} /> },
    { name: 'Invoices & Billing', path: '/dashboard/invoices', icon: <FileText size={20} /> },
    { name: 'Support Tickets', path: '/dashboard/support', icon: <MessageSquare size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-slate-200">
           <Link to="/" className="font-bold text-xl text-[#1e3a8a] flex items-center">
             <div className="w-6 h-6 mr-2 flex flex-wrap gap-[1px]">
                <div className="w-[11px] h-[11px] bg-[#89b4d8]"></div>
                <div className="w-[11px] h-[11px] bg-[#1e3a8a]"></div>
                <div className="w-[11px] h-[11px] bg-[#1e3a8a]"></div>
                <div className="w-[11px] h-[11px] bg-gray-300"></div>
             </div>
             PIXEL CORRIDOR
           </Link>
        </div>

        <div className="flex-grow py-6 px-4">
           <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-2">Menu</div>
           <nav className="space-y-1">
             {menuItems.map(item => {
               const isActive = location.pathname === item.path;
               return (
                 <Link 
                   key={item.path} 
                   to={item.path}
                   className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-100'}`}
                 >
                   <span className={`mr-3 ${isActive ? 'text-blue-600' : 'text-slate-400'}`}>{item.icon}</span>
                   {item.name}
                 </Link>
               );
             })}
           </nav>
        </div>

        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center space-x-3 mb-4 px-2">
             <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
               {user?.email?.charAt(0).toUpperCase()}
             </div>
             <div className="overflow-hidden">
               <div className="text-sm font-semibold text-slate-800 truncate">{user?.email}</div>
               <div className="text-xs text-slate-500 capitalize">{profile?.role}</div>
             </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center w-full px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
          >
            <LogOut size={18} className="mr-3" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-50">
        <div className="p-8 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
