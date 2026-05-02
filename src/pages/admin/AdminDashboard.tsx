import React from 'react';
import { useAuth } from '../../contexts/AuthContext';

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
         <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
           <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Active Leads</h3>
           <div className="text-3xl font-bold text-[#1e3a8a]">12</div>
         </div>
         <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
           <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Projects in Dev</h3>
           <div className="text-3xl font-bold text-[#1e3a8a]">5</div>
         </div>
         <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
           <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Open Tickets</h3>
           <div className="text-3xl font-bold text-orange-500">3</div>
         </div>
      </div>
    </div>
  );
}
