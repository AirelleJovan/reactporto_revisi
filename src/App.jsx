import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster, toast } from 'react-hot-toast';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';
import NotFound from './pages/NotFound';
import MatrixRain from './components/ui/MatrixRain';
import { useTheme } from './hooks/useTheme';

function App() {
  const location = useLocation();
  const { theme } = useTheme();
  const [matrixActive, setMatrixActive] = useState(false);

  useEffect(() => {
    let keysTyped = '';
    const handleKeyDown = (e) => {
      keysTyped += e.key.toLowerCase();
      keysTyped = keysTyped.slice(-6);

      if (keysTyped.endsWith('matrix') || keysTyped.endsWith('rpl')) {
        setMatrixActive(prev => !prev);
        keysTyped = '';
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    // Show toast only when state turns true (skip on initial load when false)
    if (matrixActive) {
      toast('Matrix mode activated! Type matrix/rpl again to exit.', {
        icon: '💻',
        style: {
          borderRadius: '12px',
          background: '#0b0f19',
          color: '#10b981',
          border: '1px solid rgba(16, 185, 129, 0.25)',
          fontFamily: 'monospace',
          fontSize: '12px',
        },
      });
    }
  }, [matrixActive]);

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-400 bg-brand-bg text-brand-text relative">
      {matrixActive && <MatrixRain />}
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
