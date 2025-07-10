import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Language } from '../types';
import { t } from '../utils/i18n';

interface ContactProps {
  language: Language;
}

const Contact: React.FC<ContactProps> = ({ language }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('contact', language)}</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {language === 'fr' 
              ? 'Contactez-nous pour discuter de vos projets. Notre équipe d\'experts est à votre écoute.'
              : 'اتصل بنا لمناقشة مشاريعك. فريق خبرائنا في خدمتك.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                {language === 'fr' ? 'Nos coordonnées' : 'معلومات الاتصال'}
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-medium text-gray-900">
                      {language === 'fr' ? 'Adresse' : 'العنوان'}
                    </h3>
                    <p className="text-gray-600">
                      123 Avenue des Champs-Élysées<br />
                      75008 Paris, France
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-medium text-gray-900">
                      {language === 'fr' ? 'Téléphone' : 'الهاتف'}
                    </h3>
                    <p className="text-gray-600">+33 1 23 45 67 89</p>
                    <p className="text-gray-600">+33 1 23 45 67 90</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-medium text-gray-900">
                      {language === 'fr' ? 'Email' : 'البريد الإلكتروني'}
                    </h3>
                    <p className="text-gray-600">contact@techsecure-pro.com</p>
                    <p className="text-gray-600">support@techsecure-pro.com</p>
                  </div>
                </div>

                

                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-medium text-gray-900">
                      {language === 'fr' ? 'Horaires d\'ouverture' : 'ساعات العمل'}
                    </h3>
                    <p className="text-gray-600">
                      {language === 'fr' ? 'Lundi - Vendredi: 8h00 - 18h00' : 'الاثنين - الجمعة: 8:00 - 18:00'}
                    </p>
                    <p className="text-gray-600">
                      {language === 'fr' ? 'Samedi: 9h00 - 12h00' : 'السبت: 9:00 - 12:00'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {language === 'fr' ? 'Localisation' : 'الموقع'}
              </h2>
              <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">
                    {language === 'fr' ? 'Carte interactive' : 'خريطة تفاعلية'}
                  </p>
                  <p className="text-sm text-gray-400">
                    {language === 'fr' ? 'Paris, France' : 'باريس، فرنسا'}
                  </p>
                </div>
              </div>
            </div>

            {/* Additional Offices */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {language === 'fr' ? 'Autres bureaux' : 'مكاتب أخرى'}
              </h2>
              
              <div className="space-y-4">
                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-medium text-gray-900">Lyon</h3>
                  <p className="text-gray-600 text-sm">45 Rue de la République, 69002 Lyon</p>
                  <p className="text-gray-600 text-sm">+33 4 78 90 12 34</p>
                </div>
                
                <div className="border-l-4 border-green-600 pl-4">
                  <h3 className="font-medium text-gray-900">Marseille</h3>
                  <p className="text-gray-600 text-sm">12 Boulevard Michelet, 13008 Marseille</p>
                  <p className="text-gray-600 text-sm">+33 4 91 23 45 67</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              {language === 'fr' ? 'Envoyez-nous un message' : 'أرسل لنا رسالة'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'fr' ? 'Nom complet *' : 'الاسم الكامل *'}
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'fr' ? 'Email *' : 'البريد الإلكتروني *'}
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'fr' ? 'Téléphone' : 'الهاتف'}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'fr' ? 'Sujet *' : 'الموضوع *'}
                  </label>
                  <select
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">
                      {language === 'fr' ? 'Sélectionnez un sujet' : 'اختر موضوعًا'}
                    </option>
                    <option value="info">
                      {language === 'fr' ? 'Demande d\'information' : 'طلب معلومات'}
                    </option>
                    <option value="quote">
                      {language === 'fr' ? 'Demande de devis' : 'طلب عرض سعر'}
                    </option>
                    <option value="support">
                      {language === 'fr' ? 'Support technique' : 'الدعم التقني'}
                    </option>
                    <option value="partnership">
                      {language === 'fr' ? 'Partenariat' : 'شراكة'}
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {language === 'fr' ? 'Message *' : 'الرسالة *'}
                </label>
                <textarea
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder={language === 'fr' 
                    ? 'Décrivez votre projet ou votre demande...'
                    : 'صف مشروعك أو طلبك...'
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitted}
                className={`w-full flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
                  isSubmitted
                    ? 'bg-green-600 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                <Send className="w-5 h-5" />
                <span>
                  {isSubmitted
                    ? (language === 'fr' ? 'Message envoyé!' : 'تم إرسال الرسالة!')
                    : (language === 'fr' ? 'Envoyer le message' : 'إرسال الرسالة')
                  }
                </span>
              </button>
            </form>

            {/* Emergency Contact */}
            <div className="mt-8 p-4 bg-red-50 rounded-lg">
              <h3 className="text-lg font-semibold text-red-900 mb-2">
                {language === 'fr' ? 'Urgence?' : 'حالة طارئة؟'}
              </h3>
              <p className="text-red-800 mb-3">
                {language === 'fr' 
                  ? 'Pour les urgences techniques, contactez notre ligne d\'assistance 24h/24.'
                  : 'للحالات الطارئة التقنية، اتصل بخط المساعدة على مدار 24 ساعة.'}
              </p>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-red-600" />
                <span className="font-semibold text-red-900">+33 1 23 45 67 99</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;