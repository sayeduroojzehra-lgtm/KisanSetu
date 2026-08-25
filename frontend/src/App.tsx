import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/routing/ScrollToTop';
import ProtectedRoute from './components/routing/ProtectedRoute';
import PWAInstallBanner from './components/pwa/PWAInstallBanner';
import HomePage from './pages/HomePage';
import MarketplacePage from './pages/MarketplacePage';
import MandiPricesPage from './pages/MandiPricesPage';
import WeatherPage from './pages/WeatherPage';
import SchemesPage from './pages/SchemesPage';
import AdvisoryPage from './pages/AdvisoryPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/marketplace" element={<MarketplacePage />} />
              <Route path="/prices" element={<MandiPricesPage />} />
              <Route path="/weather" element={<WeatherPage />} />
              <Route path="/schemes" element={<SchemesPage />} />
              <Route path="/advisory" element={<AdvisoryPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <PWAInstallBanner />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}
