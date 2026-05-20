import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';
import { cn } from '../../utils/cn';

export const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/projects', label: t('nav.projects') },
    { path: '/contact', label: t('nav.contact') },
  ];

  const handleLanguageToggle = () => {
    const currentLang = i18n.language || 'id';
    const nextLang = currentLang.startsWith('en') ? 'id' : 'en';
    i18n.changeLanguage(nextLang);
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
        scrolled 
          ? 'glass-nav py-3 shadow-sm' 
          : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link 
          to="/" 
          onClick={() => setIsOpen(false)}
          className="text-lg font-bold font-display tracking-tight text-brand-text flex items-center gap-1.5 cursor-pointer"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-brand-accent animate-pulse" />
          <span>Jovan</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    cn(
                      'text-sm font-medium transition-colors hover:text-brand-accent nav-dot relative py-1 cursor-pointer',
                      isActive ? 'text-brand-accent nav-dot-active' : 'text-brand-muted'
                    )
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="h-4 w-[1px] bg-brand-border/60" />

          {/* Theme Switcher Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-brand-border bg-brand-card hover:bg-brand-border/40 text-brand-accent transition-all duration-300 cursor-pointer select-none"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 animate-spin-slow" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Language Selector Button */}
          <button
            onClick={handleLanguageToggle}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-brand-border bg-brand-card hover:bg-brand-border/40 text-xs font-bold text-brand-muted hover:text-brand-text transition-all duration-300 cursor-pointer select-none uppercase tracking-wider"
            aria-label="Toggle language"
          >
            <Globe className="h-3.5 w-3.5 text-brand-accent/80" />
            <span>{(i18n.language || 'id').startsWith('en') ? 'EN' : 'ID'}</span>
          </button>
        </div>

        {/* Mobile Menu Action Bar */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Theme switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-brand-border bg-brand-card hover:bg-brand-border/40 text-brand-accent transition-colors cursor-pointer select-none"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Language selector */}
          <button
            onClick={handleLanguageToggle}
            className="px-2.5 py-1.5 rounded-xl border border-brand-border bg-brand-card hover:bg-brand-border/40 text-xs font-bold text-brand-muted hover:text-brand-text transition-colors cursor-pointer select-none uppercase tracking-wider"
            aria-label="Toggle language"
          >
            {(i18n.language || 'id').startsWith('en') ? 'EN' : 'ID'}
          </button>

          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl border border-brand-border bg-brand-card text-brand-text transition-colors cursor-pointer"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden glass border-b border-brand-border overflow-hidden absolute top-full left-0 right-0 shadow-lg"
          >
            <ul className="flex flex-col gap-1.5 px-6 py-5">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'block w-full py-2.5 px-4 rounded-xl text-sm font-medium transition-colors cursor-pointer text-left',
                        isActive 
                          ? 'bg-brand-accent/15 text-brand-accent font-semibold' 
                          : 'text-brand-muted hover:bg-brand-border/20 hover:text-brand-text'
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
