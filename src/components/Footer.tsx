import React from 'react';
import { Link } from 'react-router-dom';
import {
  Satellite,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-b from-slate-900 via-slate-950 to-black text-white relative overflow-hidden">
      {/* Subtle Background Animation Layer */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="grid-connections h-full w-full animate-pulse" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo & Description */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                <Satellite className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent">
                  AHSat
                </h2>
                <span className="text-xs text-gray-400">Satellite Services</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Solutions techniques avancées : sécurité, domotique, éclairage et connectivité pour l’avenir.
            </p>
            <div className="flex space-x-4 mt-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <Icon
                  key={i}
                  className="w-5 h-5 text-gray-400 hover:text-cyan-400 hover:scale-110 transition duration-300 cursor-pointer"
                />
              ))}
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-cyan-400">Liens rapides</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              {[
                { name: 'Produits', href: '/products' },
                { name: 'À propos', href: '/about' },
                { name: 'Actualités', href: '/news' },
                { name: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="hover:text-cyan-400 flex items-center gap-2 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Produits */}
   {/* Produits */}
<div>
  <h3 className="text-lg font-semibold mb-5 text-cyan-400">Nos Produits</h3>
  <ul className="space-y-3 text-sm text-gray-300">
    {[
      { name: 'Sécurité Électronique', id: 'security' },
      { name: 'Domotique & Automatismes', id: 'homeAutomation' },
      { name: 'Électricité', id: 'electricity' },
      { name: 'Réseau', id: 'network' },
    ].map((item) => (
      <li key={item.id}>
        <Link
          to={`/products?category=${item.id}`}
          className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          {item.name}
        </Link>
      </li>
    ))}
  </ul>
</div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-cyan-400">Contact</h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 bg-cyan-500/10 rounded-lg flex items-center justify-center">
                  <Phone className="w-4 h-4 text-cyan-400" />
                </div>
                <span>+216 74 123 456</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 bg-cyan-500/10 rounded-lg flex items-center justify-center">
                  <Mail className="w-4 h-4 text-cyan-400" />
                </div>
                <span>contact@ahsat.tn</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 bg-cyan-500/10 rounded-lg flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                </div>
                <span>Sfax, Tunisie</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} AHSat. Tous droits réservés.</p>
          <p className="text-cyan-400 font-medium">Solutions Techniques Avancées</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
