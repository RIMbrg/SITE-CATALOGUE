import React, { useState } from 'react';
import { Lock, User, FileText, Settings, Download, MessageSquare } from 'lucide-react';
import { Language } from '../types';
import { t } from '../utils/i18n';

interface ClientSpaceProps {
  language: Language;
}

const ClientSpace: React.FC<ClientSpaceProps> = ({ language }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginData({ email: '', password: '' });
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
          <div className="text-center mb-8">
            <Lock className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {t('clientSpace', language)}
            </h1>
            <p className="text-gray-600">
              {language === 'fr' 
                ? 'Connectez-vous pour accéder à votre espace personnel'
                : 'قم بتسجيل الدخول للوصول إلى مساحتك الشخصية'}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {language === 'fr' ? 'Email' : 'البريد الإلكتروني'}
              </label>
              <input
                type="email"
                required
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="client@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {language === 'fr' ? 'Mot de passe' : 'كلمة المرور'}
              </label>
              <input
                type="password"
                required
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              {language === 'fr' ? 'Se connecter' : 'تسجيل الدخول'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
              {language === 'fr' ? 'Mot de passe oublié?' : 'نسيت كلمة المرور؟'}
            </a>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">
              {language === 'fr' ? 'Pas encore de compte?' : 'لا تملك حساباً بعد؟'}
            </p>
            <button className="text-blue-600 hover:text-blue-700 font-semibold text-sm">
              {language === 'fr' ? 'Demander un accès' : 'طلب الوصول'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {language === 'fr' ? 'Bienvenue, Jean Dupont' : 'مرحباً، جان دوبون'}
              </h1>
              <p className="text-gray-600">
                {language === 'fr' ? 'Dernière connexion: 15 Jan 2024' : 'آخر اتصال: 15 يناير 2024'}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              {language === 'fr' ? 'Déconnexion' : 'تسجيل الخروج'}
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'dashboard', label: language === 'fr' ? 'Tableau de bord' : 'لوحة التحكم', icon: User },
                { id: 'projects', label: language === 'fr' ? 'Mes projets' : 'مشاريعي', icon: FileText },
                { id: 'documents', label: language === 'fr' ? 'Documents' : 'الوثائق', icon: Download },
                { id: 'support', label: language === 'fr' ? 'Support' : 'الدعم', icon: MessageSquare },
                { id: 'settings', label: language === 'fr' ? 'Paramètres' : 'الإعدادات', icon: Settings },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          {activeTab === 'dashboard' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                {language === 'fr' ? 'Tableau de bord' : 'لوحة التحكم'}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-blue-900 mb-2">
                    {language === 'fr' ? 'Projets actifs' : 'المشاريع النشطة'}
                  </h3>
                  <div className="text-3xl font-bold text-blue-600">3</div>
                </div>
                
                <div className="bg-green-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-green-900 mb-2">
                    {language === 'fr' ? 'Projets terminés' : 'المشاريع المكتملة'}
                  </h3>
                  <div className="text-3xl font-bold text-green-600">12</div>
                </div>
                
                <div className="bg-yellow-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-yellow-900 mb-2">
                    {language === 'fr' ? 'Devis en attente' : 'عروض الأسعار المعلقة'}
                  </h3>
                  <div className="text-3xl font-bold text-yellow-600">2</div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {language === 'fr' ? 'Activité récente' : 'النشاط الأخير'}
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">
                        {language === 'fr' ? 'Nouveau devis généré' : 'تم إنشاء عرض سعر جديد'}
                      </p>
                      <p className="text-sm text-gray-500">
                        {language === 'fr' ? 'Projet sécurité bureau - 15 Jan 2024' : 'مشروع أمان المكتب - 15 يناير 2024'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Download className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">
                        {language === 'fr' ? 'Documentation mise à jour' : 'تم تحديث الوثائق'}
                      </p>
                      <p className="text-sm text-gray-500">
                        {language === 'fr' ? 'Manuel installation domotique - 12 Jan 2024' : 'دليل تركيب الأتمتة المنزلية - 12 يناير 2024'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                {language === 'fr' ? 'Mes projets' : 'مشاريعي'}
              </h2>
              
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {language === 'fr' ? 'Sécurisation Bureau Entreprise' : 'تأمين مكتب الشركة'}
                      </h3>
                      <p className="text-gray-600">
                        {language === 'fr' ? 'Installation système sécurité complet' : 'تركيب نظام أمان شامل'}
                      </p>
                    </div>
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                      {language === 'fr' ? 'En cours' : 'قيد التنفيذ'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      {language === 'fr' ? 'Début: 10 Jan 2024' : 'البداية: 10 يناير 2024'}
                    </span>
                    <button className="text-blue-600 hover:text-blue-700 font-semibold">
                      {language === 'fr' ? 'Voir détails' : 'عرض التفاصيل'}
                    </button>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {language === 'fr' ? 'Domotique Résidence Privée' : 'أتمتة المنزل الخاص'}
                      </h3>
                      <p className="text-gray-600">
                        {language === 'fr' ? 'Système domotique complet avec éclairage intelligent' : 'نظام أتمتة منزلية شامل مع إضاءة ذكية'}
                      </p>
                    </div>
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                      {language === 'fr' ? 'Terminé' : 'مكتمل'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      {language === 'fr' ? 'Terminé: 20 Déc 2023' : 'مكتمل: 20 ديسمبر 2023'}
                    </span>
                    <button className="text-blue-600 hover:text-blue-700 font-semibold">
                      {language === 'fr' ? 'Voir détails' : 'عرض التفاصيل'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'documents' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                {language === 'fr' ? 'Documents' : 'الوثائق'}
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Download className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">
                        {language === 'fr' ? 'Manuel Installation Sécurité.pdf' : 'دليل تركيب الأمان.pdf'}
                      </p>
                      <p className="text-sm text-gray-500">2.3 MB</p>
                    </div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 font-semibold">
                    {language === 'fr' ? 'Télécharger' : 'تحميل'}
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Download className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">
                        {language === 'fr' ? 'Garantie Produits.pdf' : 'ضمان المنتجات.pdf'}
                      </p>
                      <p className="text-sm text-gray-500">1.8 MB</p>
                    </div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 font-semibold">
                    {language === 'fr' ? 'Télécharger' : 'تحميل'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'support' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                {language === 'fr' ? 'Support' : 'الدعم'}
              </h2>
              
              <div className="space-y-6">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-blue-900 mb-2">
                    {language === 'fr' ? 'Contactez notre équipe' : 'اتصل بفريقنا'}
                  </h3>
                  <p className="text-blue-800 mb-4">
                    {language === 'fr' 
                      ? 'Notre équipe de support est disponible pour vous aider avec vos questions techniques.'
                      : 'فريق الدعم متاح لمساعدتك في أسئلتك التقنية.'}
                  </p>
                  <div className="flex space-x-4">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      {language === 'fr' ? 'Nouvelle demande' : 'طلب جديد'}
                    </button>
                    <button className="bg-white text-blue-600 border border-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors">
                      {language === 'fr' ? 'Appeler' : 'اتصل'} +33 1 23 45 67 89
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    {language === 'fr' ? 'Mes tickets de support' : 'تذاكر الدعم الخاصة بي'}
                  </h3>
                  <div className="space-y-4">
                    <div className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium text-gray-900">
                          {language === 'fr' ? 'Problème configuration caméra' : 'مشكلة تكوين الكاميرا'}
                        </h4>
                        <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                          {language === 'fr' ? 'En cours' : 'قيد المعالجة'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        {language === 'fr' ? 'Ticket #TSP-2024-001' : 'تذكرة #TSP-2024-001'}
                      </p>
                      <p className="text-sm text-gray-500">
                        {language === 'fr' ? 'Créé le 14 Jan 2024' : 'تم إنشاؤه في 14 يناير 2024'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                {language === 'fr' ? 'Paramètres' : 'الإعدادات'}
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    {language === 'fr' ? 'Informations personnelles' : 'المعلومات الشخصية'}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {language === 'fr' ? 'Nom' : 'الاسم'}
                      </label>
                      <input
                        type="text"
                        defaultValue="Jean Dupont"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {language === 'fr' ? 'Email' : 'البريد الإلكتروني'}
                      </label>
                      <input
                        type="email"
                        defaultValue="jean.dupont@example.com"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    {language === 'fr' ? 'Préférences' : 'التفضيلات'}
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700">
                        {language === 'fr' ? 'Notifications par email' : 'الإشعارات بالبريد الإلكتروني'}
                      </span>
                      <button className="bg-blue-600 w-12 h-6 rounded-full p-1 transition-colors">
                        <div className="bg-white w-4 h-4 rounded-full transform translate-x-6 transition-transform"></div>
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700">
                        {language === 'fr' ? 'Notifications push' : 'إشعارات الدفع'}
                      </span>
                      <button className="bg-gray-300 w-12 h-6 rounded-full p-1 transition-colors">
                        <div className="bg-white w-4 h-4 rounded-full transition-transform"></div>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
                    {language === 'fr' ? 'Sauvegarder' : 'حفظ'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClientSpace;