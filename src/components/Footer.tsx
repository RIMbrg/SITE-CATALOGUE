import React from 'react';
import { Link } from 'react-router-dom';
import { Satellite, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-black text-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="grid-connections h-full w-full"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="satellite-waves w-10 h-10 flex items-center justify-center">
                  <Satellite className="w-6 h-6 text-cyan-400" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent">
                  AHSat
                </span>
                <span className="text-xs text-gray-400 -mt-1">Satellite Services</span>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Solutions techniques avancées : sécurité, domotique, éclairage et connectivité pour l'avenir.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-gray-400 hover:text-cyan-400 cursor-pointer transition-colors duration-300" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-cyan-400 cursor-pointer transition-colors duration-300" />
              <Linkedin className="w-5 h-5 text-gray-400 hover:text-cyan-400 cursor-pointer transition-colors duration-300" />
              <Instagram className="w-5 h-5 text-gray-400 hover:text-cyan-400 cursor-pointer transition-colors duration-300" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-cyan-400">Liens rapides</h3>
            <ul className="space-y-2">
              <li><Link to="/products" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center space-x-2">
                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                <span>Produits</span>
              </Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center space-x-2">
                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                <span>À propos</span>
              </Link></li>
              <li><Link to="/news" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center space-x-2">
                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                <span>Actualités</span>
              </Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center space-x-2">
                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                <span>Contact</span>
              </Link></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-cyan-400">Nos Produits</h3>
            <ul className="space-y-2">
              <li><span className="text-gray-300 flex items-center space-x-2">
                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                <span>Sécurité Électronique</span>
              </span></li>
              <li><span className="text-gray-300 flex items-center space-x-2">
                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                <span>Domotique & Automatismes</span>
              </span></li>
              <li><span className="text-gray-300 flex items-center space-x-2">
                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                <span>Électricité</span>
              </span></li>
              <li><span className="text-gray-300 flex items-center space-x-2">
                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                <span>Réseau</span>
              </span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-cyan-400">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                  <Phone className="w-4 h-4 text-cyan-400" />
                </div>
                <span className="text-gray-300 text-sm">+216 74 123 456</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                  <Mail className="w-4 h-4 text-cyan-400" />
                </div>
                <span className="text-gray-300 text-sm">contact@ahsat.tn</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                </div>
                <span className="text-gray-300 text-sm">Sfax, Tunisie</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              &copy; 2024 AHSat. Tous droits réservés.
            </p>
            <p className="text-cyan-400 text-sm font-medium">
              Solutions Techniques Avancées
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;