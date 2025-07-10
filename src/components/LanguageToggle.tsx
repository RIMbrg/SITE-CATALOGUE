import React from 'react';
import { Globe } from 'lucide-react';
import { Language } from '../types';

interface LanguageToggleProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
}

const LanguageToggle: React.FC<LanguageToggleProps> = ({ language, onLanguageChange }) => {
  return (
    <div className="flex items-center space-x-2">
      <Globe className="w-4 h-4 text-cyan-400" />
      <div className="flex bg-slate-800/50 backdrop-blur-sm rounded-lg p-1 border border-cyan-500/20">
        <button
          onClick={() => onLanguageChange('fr')}
          className={`px-3 py-1 text-sm font-medium rounded-md transition-all duration-200 ${
            language === 'fr'
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
              : 'text-gray-400 hover:text-white hover:bg-slate-700'
          }`}
        >
          FR
        </button>
        <button
          onClick={() => onLanguageChange('ar')}
          className={`px-3 py-1 text-sm font-medium rounded-md transition-all duration-200 ${
            language === 'ar'
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
              : 'text-gray-400 hover:text-white hover:bg-slate-700'
          }`}
        >
          AR
        </button>
      </div>
    </div>
  );
};

export default LanguageToggle;