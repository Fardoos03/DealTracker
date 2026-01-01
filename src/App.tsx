import { Navigate, Route, Routes } from 'react-router-dom';
import { useEffect } from 'react';
import { AppShell } from './components/layout/AppShell';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { PublicRoute } from './components/layout/PublicRoute';
import { ToastProvider } from './components/ui/Toast';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { SponsorshipsPage } from './pages/SponsorshipsPage';
import { NewSponsorshipPage } from './pages/NewSponsorshipPage';
import { SponsorshipDetailPage } from './pages/SponsorshipDetailPage';
import { SettingsPage } from './pages/SettingsPage';
import { useSponsorshipStore } from './store/sponsorshipStore';

function App() {
  const { initialize } = useSponsorshipStore();

  useEffect(() => {
    void initialize();
  }, [initialize]);

  return (
    <ToastProvider>
      <Routes>
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<AppShell />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/sponsorships" element={<SponsorshipsPage />} />
            <Route path="/sponsorships/new" element={<NewSponsorshipPage />} />
            <Route path="/sponsorships/:id" element={<SponsorshipDetailPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </ToastProvider>
  );
}

export default App;
