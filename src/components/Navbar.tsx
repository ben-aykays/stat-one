import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Activity,
  Phone,
  Clock,
  ShieldCheck,
  ChevronRight,
  Sun,
  Moon,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const stored = window.localStorage.getItem('theme');
    const initial = stored === 'dark' ? 'dark' : 'light';
    setTheme(initial);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-light', 'theme-dark');
    root.classList.add(`theme-${theme}`);
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Patient Hub', path: '/resources' },
    { name: 'Contact', path: '/contact' },
  ];

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'py-4' : 'py-8'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`relative glass-card rounded-3xl border-white/50 shadow-2xl transition-all duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-xl' : 'bg-white/40 backdrop-blur-md'}`}>
          <div className="flex justify-between items-center h-20 px-8">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="bg-medical-blue p-2 rounded-xl shadow-lg shadow-medical-blue/20 group-hover:rotate-12 transition-transform">
                <Activity className="text-white w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-display font-black text-navy leading-none tracking-tighter">STAT ONE</span>
                <span className="text-[10px] font-bold text-medical-blue uppercase tracking-[0.2em] leading-none mt-1">Urgent Care</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <button
                onClick={toggleTheme}
                className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-navy/5 text-navy/70 hover:bg-medical-blue/10 hover:text-medical-blue transition-all border border-navy/10"
              >
                <AnimatePresence initial={false} mode="wait">
                  {theme === 'light' ? (
                    <motion.span
                      key="sun"
                      initial={{ opacity: 0, scale: 0.6, y: 4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.6, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="flex items-center justify-center"
                    >
                      <Sun className="h-5 w-5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon"
                      initial={{ opacity: 0, scale: 0.6, y: 4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.6, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="flex items-center justify-center"
                    >
                      <Moon className="h-5 w-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
              <div className="flex items-center space-x-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`text-sm font-bold uppercase tracking-widest transition-all hover:text-medical-blue relative group ${
                      location.pathname === link.path ? 'text-medical-blue' : 'text-navy/60'
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute -bottom-2 left-0 h-0.5 bg-medical-blue transition-all duration-300 ${
                        location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                ))}
                <Link to="/appointment" className="btn-primary !py-3 !px-6 text-sm">
                  Check-In Now
                </Link>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-3">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-navy/5 text-navy hover:bg-medical-blue/10 hover:text-medical-blue transition-all border border-navy/10"
              >
                {theme === 'light' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-xl bg-navy/5 text-navy hover:bg-navy/10 transition-all"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full px-4 pt-4"
          >
            <div className="glass-card rounded-4xl border-white/50 shadow-2xl p-8 space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between text-xl font-display font-bold ${location.pathname === link.path ? 'text-medical-blue' : 'text-navy'}`}
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-5 h-5 opacity-20" />
                </Link>
              ))}
              <div className="pt-6 border-t border-navy/5">
                <Link
                  to="/appointment"
                  onClick={() => setIsOpen(false)}
                  className="btn-primary w-full flex items-center justify-center"
                >
                  Check-In Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
