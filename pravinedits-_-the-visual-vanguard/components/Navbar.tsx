
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Sparkles, Instagram, Youtube, Linkedin, Music2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SiteSettings } from '../types';

interface NavbarProps {
  settings: SiteSettings;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ settings, isDarkMode, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Showcase', path: '/showcase' },
    { name: 'AI Lab', path: '/lab', special: true },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  const socialLinks = [
    { icon: <Instagram size={20} />, path: settings.socialLinks.instagram },
    { icon: <Youtube size={20} />, path: settings.socialLinks.youtube },
    { icon: <Music2 size={20} />, path: settings.socialLinks.tiktok },
    { icon: <Linkedin size={20} />, path: settings.socialLinks.linkedin },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-4 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-3xl font-black tracking-tighter theme-text-primary italic">
              {settings.siteName.toUpperCase()}
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-bold transition-all flex items-center space-x-1.5 ${
                  isActive(link.path) 
                  ? 'theme-text-primary' 
                  : link.special ? 'text-blue-400 animate-pulse' : 'text-slate-400 hover:text-white'
                }`}
              >
                {link.special && <Sparkles size={14} />}
                <span>{link.name}</span>
              </Link>
            ))}
            
            <div className="h-6 w-px bg-slate-800"></div>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-600" />}
            </button>
            
            <Link
              to="/contact"
              className="theme-bg-primary hover:scale-105 active:scale-95 text-white px-8 py-3 rounded-full text-sm font-black transition-all shadow-lg shadow-blue-500/20"
            >
              HIRE US
            </Link>
          </div>

          {/* Mobile toggle */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-white/10"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-white"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-50 bg-black flex flex-col p-8 md:hidden"
          >
            <div className="flex justify-between items-center mb-16">
              <span className="text-2xl font-black italic">{settings.siteName.toUpperCase()}</span>
              <button onClick={() => setIsOpen(false)} className="p-2"><X size={32} /></button>
            </div>
            <div className="space-y-8 flex-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block text-5xl font-black tracking-tighter ${
                    isActive(link.path) ? 'theme-text-primary' : 'text-slate-700'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            
            <div className="flex items-center space-x-6 mb-8 px-2">
              {socialLinks.map((social, idx) => (
                social.path && (
                  <a key={idx} href={social.path} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors">
                    {social.icon}
                  </a>
                )
              ))}
            </div>

            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center theme-bg-primary text-white py-6 rounded-3xl font-black text-xl"
            >
              GET A QUOTE
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
