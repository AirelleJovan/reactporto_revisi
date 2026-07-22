import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';
import NotFound from './pages/NotFound';
import { useTheme } from './hooks/useTheme';

function App() {
  const location = useLocation();
  const { theme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-400 bg-brand-bg text-brand-text">
      {/* Toast Notification Provider */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: theme === 'dark' ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.85)',
            color: theme === 'dark' ? '#f1f5f9' : '#1e293b',
            border: theme === 'dark' ? '1px solid rgba(51, 65, 85, 0.5)' : '1px solid rgba(226, 232, 240, 0.8)',
            backdropFilter: 'blur(10px)',
            borderRadius: '12px',
            fontSize: '13px',
            fontWeight: 500,
            fontFamily: 'system-ui, sans-serif',
          },
        }}
      />

      {/* Sticky header navbar */}
      <Navbar />

      {/* Animated route contents */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>

      {/* Bottom footer links */}
      <Footer />
    </div>
  );
}

export default App;
