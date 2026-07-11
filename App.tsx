import React, { Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { auth } from './services/firebase';
import BottomNav from './components/BottomNav';
import { KolamSpinner } from './components/KolamSpinner';

const HomePage = React.lazy(() => import('./pages/HomePage'));
const PlanPage = React.lazy(() => import('./pages/PlanPage'));
const ChecklistPage = React.lazy(() => import('./pages/ChecklistPage'));
const TravelPage = React.lazy(() => import('./pages/TravelPage'));
const ReportsPage = React.lazy(() => import('./pages/ReportsPage'));
const SettingsPage = React.lazy(() => import('./pages/SettingsPage'));
const AlertsPage = React.lazy(() => import('./pages/AlertsPage'));
const OnboardingPage = React.lazy(() => import('./pages/OnboardingPage'));

// Hide BottomNav on onboarding page
const NavWrapper: React.FC<{ user: any }> = ({ user }) => {
  const location = useLocation();
  const hideNav = !user || location.pathname === '/onboarding';
  if (hideNav) return null;
  return <BottomNav />;
};

const AppRoutes: React.FC<{ user: any }> = ({ user }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Suspense fallback={<KolamSpinner />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/plan" element={<PlanPage />} />
          <Route path="/checklist" element={<ChecklistPage />} />
          <Route path="/travel" element={<TravelPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/alerts" element={<AlertsPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <NavWrapper user={user} />
    </div>
  );
};

const App: React.FC = () => {
  const [user, setUser] = useState<any>(undefined);

  useEffect(() => {
    // Instantly resolve user from the local storage mock
    setUser(auth.currentUser);
  }, []);

  // While loading state, show a full-screen spinner
  if (user === undefined) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <KolamSpinner label="Loading…" />
      </div>
    );
  }

  return (
    <BrowserRouter>
      <AppRoutes user={user} />
    </BrowserRouter>
  );
};

export default App;
