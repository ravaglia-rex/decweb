import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { useAuth0 } from '@auth0/auth0-react';
import { Toaster } from '@/components/ui/toaster';
import Layout from '@/components/Layout';

// Auth Components
import { Auth0ProviderWithNavigate } from '@/components/auth/Auth0ProviderWithNavigate';
import LoginButton from '@/components/auth/LoginButton';
import LogoutButton from '@/components/auth/LogoutButton';
import Profile from '@/components/auth/Profile';

// Public pages
import Home from '@/pages/Home';
import Workshops from '@/pages/Workshops';
import CreditCourses from '@/pages/CreditCourses';
import DiplomaProgram from '@/pages/DiplomaProgram';
import SummerPrograms from '@/pages/SummerPrograms';
import Results from '@/pages/Results';
import ForSchools from '@/pages/ForSchools';
import ForUniversities from '@/pages/ForUniversities';
import About from '@/pages/About';
import FAQs from '@/pages/FAQs';
import Contact from '@/pages/Contact';
import Apply from '@/pages/Apply';
import Privacy from '@/pages/Privacy';
import Terms from '@/pages/Terms';
import Cookies from '@/pages/Cookies';
import Success from '@/pages/Success';
import PublicPreview from '@/pages/PublicPreview';
import AnalyticsListener from './AnalyticsListener';
import AnalyticsProvider from "@/components/AnalyticsProvider";
import AnalyticsRouterListener from "@/components/AnalyticsRouterListener";
import RequireAuth from '@/components/auth/RequireAuth';
import DiplomaWelcomePage from '@/pages/DiplomaWelcome';
import DiplomaGate from '@/components/auth/RequireDiplomaStudent';

// Admin pages
import AdminLayout from '@/admin/AdminLayout';
import InboxPage from '@/admin/InboxPage';
import LeadDetailPage from '@/admin/LeadDetailPage';
import AdminLogin from '@/pages/AdminLogin';

// Authentication Status UI Component
const AuthFloatingUI = () => {
  const { isAuthenticated, isLoading } = useAuth0();
  
  // Don't render anything while checking auth status to avoid flicker
  if (isLoading) return null;

  return (
    <div className="fixed top-24 right-4 z-50 flex flex-col items-end gap-2 pointer-events-none">
      <div className="pointer-events-auto transition-all duration-300 ease-in-out">
        {!isAuthenticated ? (
          <LoginButton />
        ) : (
          <div className="flex flex-col gap-1 items-end">
            <Profile />
            <div className="bg-white p-1 rounded-lg shadow-md border border-slate-200 mt-1 w-full">
              <LogoutButton />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function App() {
  return (
    <HelmetProvider>
      <Router>
        <Auth0ProviderWithNavigate>
          <AnalyticsListener />
          <AnalyticsProvider />
          <AnalyticsRouterListener />
          
          {/* Global Auth UI Widget */}
          <AuthFloatingUI />

          <Routes>
            {/* Public preview route stays separate */}
            <Route path="/public-preview" element={<PublicPreview />} />

            {/* Admin routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/*" element={<AdminLayout />}>
              <Route path="inbox" element={<InboxPage />} />
              <Route path="item/:sourceTable/:sourceId" element={<LeadDetailPage />} />
            </Route>

            {/* Main public site */}
            <Route
              path="/*"
              element={
                <Layout>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/workshops" element={<Workshops />} />
                    <Route path="/credit-courses" element={<CreditCourses />} />
                    <Route
                      path="/diploma-welcome"
                      element={
                        <DiplomaGate>
                          <DiplomaWelcomePage />
                         </DiplomaGate>
                      }
                    />
                    <Route path="/summer-programs" element={<SummerPrograms />} />
                    <Route path="/results" element={<Results />} />
                    <Route path="/for-schools" element={<ForSchools />} />
                    <Route path="/for-universities" element={<ForUniversities />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/faqs" element={<FAQs />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/apply" element={<Apply />} />
                    <Route path="/privacy" element={<Privacy />} />
                    <Route path="/terms" element={<Terms />} />
                    <Route path="/cookies" element={<Cookies />} />
                    <Route path="/success" element={<Success />} />
                    {/* 👇 Catchall for any unknown public route */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </Layout>
              }
            />
          </Routes>
        </Auth0ProviderWithNavigate>
        <Toaster />
      </Router>
    </HelmetProvider>
  );
}

export default App;