import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout.tsx';
import Home from './pages/public/Home.tsx';
import Websites from './pages/public/Websites.tsx';
import Maintenance from './pages/public/Maintenance.tsx';
import WebsiteFAQs from './pages/public/WebsiteFAQs.tsx';
import Systems from './pages/public/Systems.tsx';
import SEO from './pages/public/SEO.tsx';
import Hosting from './pages/public/Hosting.tsx';
import Emails from './pages/public/Emails.tsx';
import ECommerce from './pages/public/ECommerce.tsx';
import ECommerceMarketplace from './pages/public/ECommerceMarketplace.tsx';
import ECommerceBookings from './pages/public/ECommerceBookings.tsx';
import ECommerceFAQs from './pages/public/ECommerceFAQs.tsx';
import DashboardLayout from './layouts/DashboardLayout.tsx';
import DashboardDispatcher from './pages/DashboardDispatcher.tsx';
import Onboarding from './pages/client/Onboarding.tsx';
import Pipeline from './pages/admin/Pipeline.tsx';
import ClientsList from './pages/admin/ClientsList.tsx';
import Projects from './pages/shared/Projects.tsx';
import ProjectDetails from './pages/shared/ProjectDetails.tsx';
import Invoices from './pages/shared/Invoices.tsx';
import Tickets from './pages/shared/Tickets.tsx';
import { AuthProvider } from './contexts/AuthContext.tsx';
import ProtectedRoute from './components/ProtectedRoute.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="websites" element={<Websites />} />
            <Route path="websites/maintenance" element={<Maintenance />} />
            <Route path="websites/faqs" element={<WebsiteFAQs />} />
            <Route path="systems" element={<Systems />} />
            <Route path="ecommerce" element={<ECommerce />} />
            <Route path="ecommerce/marketplace" element={<ECommerceMarketplace />} />
            <Route path="ecommerce/bookings" element={<ECommerceBookings />} />
            <Route path="ecommerce/faqs" element={<ECommerceFAQs />} />
            <Route path="seo" element={<SEO />} />
            <Route path="hosting" element={<Hosting />} />
            <Route path="emails" element={<Emails />} />
          </Route>
          <Route path="/onboarding" element={<ProtectedRoute requiredRole="client"><Onboarding /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route index element={<DashboardDispatcher />} /> 
            <Route path="pipeline" element={<ProtectedRoute requiredRole="admin"><Pipeline /></ProtectedRoute>} />
            <Route path="clients" element={<ProtectedRoute requiredRole="admin"><ClientsList /></ProtectedRoute>} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/:projectId" element={<ProjectDetails />} />
            <Route path="invoices" element={<Invoices />} />
            <Route path="support" element={<Tickets />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </StrictMode>,
);
