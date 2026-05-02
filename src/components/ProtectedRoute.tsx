import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function ProtectedRoute({ children, requiredRole }: { children: React.ReactNode, requiredRole?: 'admin' | 'client' }) {
    const { user, profile, loading } = useAuth();
    
    if (loading) return <div className="min-h-screen flex items-center justify-center font-semibold text-slate-500">Loading...</div>;
    
    if (!user) return <Navigate to="/" replace />;
    
    if (requiredRole && profile?.role !== requiredRole) {
        return <Navigate to="/dashboard" replace />; // Redirect if not authorized for specific role
    }

    return <>{children}</>;
}
