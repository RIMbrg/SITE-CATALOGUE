import React from 'react';
import { Link } from 'react-router-dom';
import { Satellite, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { Language } from '../types';
import { t } from '../utils/i18n';

interface FooterProps {
  language: Language;
}

const Footer: React.FC<FooterProps> = ({ language }) => {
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
              {language === 'fr' 
                ? 'Solutions techniques avancées par satellite : sécurité, domotique, éclairage et connectivité pour l\'avenir.'
                : 'حلول تقنية متقدمة عبر الأقمار الصناعية: الأمان والأتمتة المنزلية والإضاءة والاتصال للمستقبل.'
              }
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
            <h3 className="text-lg font-semibold mb-4 text-cyan-400">{t('quickLinks', language)}</h3>
            <ul className="space-y-2">
              <li><Link to="/catalog" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center space-x-2">
                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                <span>{t('catalog', language)}</span>
              </Link></li>
              <li><Link to="/quote" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center space-x-2">
                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                <span>{t('quote', language)}</span>
              </Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center space-x-2">
                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                <span>{t('about', language)}</span>
              </Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center space-x-2">
                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                <span>{t('blog', language)}</span>
              </Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center space-x-2">
                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                <span>{t('contact', language)}</span>
              </Link></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-cyan-400">{t('ourProducts', language)}</h3>
            <ul className="space-y-2">
              <li><span className="text-gray-300 flex items-center space-x-2">
                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                <span>{t('security', language)}</span>
              </span></li>
              <li><span className="text-gray-300 flex items-center space-x-2">
                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                <span>{t('homeAutomation', language)}</span>
              </span></li>
              <li><span className="text-gray-300 flex items-center space-x-2">
                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                <span>{t('lighting', language)}</span>
              </span></li>
              <li><span className="text-gray-300 flex items-center space-x-2">
                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                <span>{language === 'fr' ? 'Réseau Satellite' : 'شبكة الأقمار الصناعية'}</span>
              </span></li>
              <li><Link to="/client-space" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center space-x-2">
                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                <span>{t('support', language)}</span>
              </Link></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-cyan-400">{t('contact', language)}</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                  <Phone className="w-4 h-4 text-cyan-400" />
                </div>
                <span className="text-gray-300 text-sm">+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                  <Mail className="w-4 h-4 text-cyan-400" />
                </div>
                <span className="text-gray-300 text-sm">contact@ahsat.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                </div>
                <span className="text-gray-300 text-sm">Paris, France</span>
              </div>
            </div>
            
            <div className="mt-6">
              <h4 className="text-sm font-semibold mb-3 text-cyan-400">{t('newsletter', language)}</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Email"
                  className="flex-1 px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-l-md text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                />
                <button className="btn-ahsat-primary rounded-l-none text-sm">
                  {t('subscribe', language)}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              &copy; 2024 AHSat. {language === 'fr' ? 'Tous droits réservés.' : 'جميع الحقوق محفوظة.'}
            </p>
            <p className="text-cyan-400 text-sm font-medium">
              {language === 'fr' ? 'Solutions Techniques Avancées' : 'حلول تقنية متقدمة'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;