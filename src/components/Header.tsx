import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Satellite, Menu, X } from 'lucide-react';
import { Language } from '../types';
import { t } from '../utils/i18n';
import LanguageToggle from './LanguageToggle';

interface HeaderProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
}

const Header: React.FC<HeaderProps> = ({ language, onLanguageChange }) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: t('home', language), href: '/' },
    { name: t('catalog', language), href: '/catalog' },
    { name: t('quote', language), href: '/quote' },
    { name: t('about', language), href: '/about' },
    { name: t('blog', language), href: '/blog' },
    { name: t('clientSpace', language), href: '/client-space' },
    { name: t('contact', language), href: '/contact' },
  ];

  return (
    <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-black text-white sticky top-0 z-50 shadow-2xl border-b border-cyan-500/20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo AHSat */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="satellite-waves w-10 h-10 flex items-center justify-center">
                <Satellite className="w-6 h-6 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent">
                AHSat
              </span>
              <span className="text-xs text-gray-400 -mt-1">Satellite Services</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-all duration-300 hover:text-cyan-400 relative group ${
                  location.pathname === item.href
                    ? 'text-cyan-400'
                    : 'text-gray-300'
                }`}
              >
                {item.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 group-hover:w-full ${
                  location.pathname === item.href ? 'w-full' : ''
                }`}></span>
              </Link>
            ))}
          </div>

          {/* Language Toggle & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <LanguageToggle language={language} onLanguageChange={onLanguageChange} />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 transition-all duration-200"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-slate-800/95 backdrop-blur-sm rounded-lg mt-2 border border-cyan-500/20">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-2 text-base font-medium rounded-md transition-all duration-200 ${
                    location.pathname === item.href
                      ? 'text-cyan-400 bg-slate-700'
                      : 'text-gray-300 hover:text-white hover:bg-slate-700'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;