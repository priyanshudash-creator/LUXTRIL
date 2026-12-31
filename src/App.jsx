import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { BookingProvider, useBooking } from './context/BookingContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import FloatingChat from './components/FloatingChat';
import IntroSplash from './components/IntroSplash';

import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import ServicesPage from './pages/ServicesPage';
import ForSalonsPage from './pages/ForSalonsPage';
import AboutPage from './pages/AboutPage';
import ReviewsPage from './pages/ReviewsPage';
import FaqPage from './pages/FaqPage';
import ContactPage from './pages/ContactPage';
import AppPage from './pages/AppPage';
import HowItWorksPage from './pages/HowItWorksPage';
import OurVisionPage from './pages/OurVisionPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import NotFoundPage from './pages/NotFoundPage';

function ToastNotification() {
  const { toast } = useBooking();
  if (!toast) return null;
  return (
    <div className="toast-banner" role="status" aria-live="polite">
      <CheckCircle2 size={16} aria-hidden="true" />
      <span>{toast}</span>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BookingProvider>
        <IntroSplash />
        <div className="site-shell">
          <Navbar />
          <main className="site-main">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/for-salons" element={<ForSalonsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/reviews" element={<ReviewsPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/app" element={<AppPage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/our-vision" element={<OurVisionPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <FloatingChat />
          <BookingModal />
          <ToastNotification />
        </div>
      </BookingProvider>
    </ThemeProvider>
  );
}
