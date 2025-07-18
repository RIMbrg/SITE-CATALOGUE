import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Satellite, Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Accueil', href: '/' },
    { name: 'À propos', href: '/about' },
    { name: 'Produits', href: '/products' },
    { name: 'Actualités', href: '/news' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
 <header className="sticky top-0 z-50 backdrop-blur-md bg-gradient-to-r from-slate-950/80 to-black/80 text-white shadow-lg border-b border-cyan-500/10">
  <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-between items-center h-16">
      {/* Logo AHSat */}
      <Link to="/" className="flex items-center space-x-3 group">
        <div className="relative animate-pulse">
          <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full shadow-md">
            <Satellite className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className="flex flex-col leading-none">
          <span className="text-xl font-extrabold bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent tracking-tight">
            AHSat
          </span>
          <span className="text-xs text-gray-400 -mt-1 tracking-wider">
            Satellite Services
          </span>
        </div>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center space-x-8">
        {navigation.map((item) => (
          <Link
            key={item.name}
            to={item.href}
            className={`relative text-sm font-medium tracking-wide transition-all duration-300 group ${
              location.pathname === item.href ? 'text-cyan-400' : 'text-gray-300 hover:text-white'
            }`}
          >
            {item.name}
            <span
              className={`absolute left-0 -bottom-1 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 ${
                location.pathname === item.href ? 'w-full' : 'w-0 group-hover:w-full'
              }`}
            />
          </Link>
        ))}
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="lg:hidden p-2 rounded-md text-cyan-400 hover:text-white hover:bg-slate-800 transition-all duration-300 focus:outline-none"
        aria-label="Toggle menu"
      >
        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>
    </div>

    {/* Mobile Navigation */}
    {isMenuOpen && (
      <div className="lg:hidden mt-2 rounded-xl bg-slate-900/90 backdrop-blur-sm border border-cyan-500/10 shadow-lg">
        <div className="flex flex-col space-y-1 p-4">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              onClick={() => setIsMenuOpen(false)}
              className={`block px-4 py-2 rounded-md text-base font-medium transition-all duration-200 ${
                location.pathname === item.href
                  ? 'text-cyan-400 bg-slate-800'
                  : 'text-gray-300 hover:text-white hover:bg-slate-800'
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