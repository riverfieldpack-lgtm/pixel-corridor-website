import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import AdminDashboard from './admin/AdminDashboard';
import ClientDashboard from './client/ClientDashboard';

export default function DashboardDispatcher() {
  const { profile } = useAuth();
  
  if (profile?.role === 'admin') {
    return <AdminDashboard />;
  }
  
  return <ClientDashboard />;
}
