import React, { useState } from 'react';
import { Send, Plus, Trash2 } from 'lucide-react';
import { Language } from '../types';
import { t } from '../utils/i18n';
import { products } from '../data/products';

interface QuoteProps {
  language: Language;
}

const Quote: React.FC<QuoteProps> = ({ language }) => {
  const [formData, setFormData] = useState({
    clientName: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    message: '',
    selectedProducts: [] as string[]
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const addProduct = () => {
    setFormData({
      ...formData,
      selectedProducts: [...formData.selectedProducts, '']
    });
  };

  const removeProduct = (index: number) => {
    const newProducts = formData.selectedProducts.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      selectedProducts: newProducts
    });
  };

  const updateProduct = (index: number, productId: string) => {
    const newProducts = [...formData.selectedProducts];
    newProducts[index] = productId;
    setFormData({
      ...formData,
      selectedProducts: newProducts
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('quote', language)}</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {language === 'fr' 
              ? 'Obtenez un devis personnalisé pour vos projets. Notre équipe d\'experts vous contactera dans les plus brefs délais.'
              : 'احصل على عرض سعر مخصص لمشاريعك. سيتواصل معك فريق خبرائنا في أقرب وقت ممكن.'}
          </p>
        </div>

        {/* Quote Form */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {language === 'fr' ? 'Informations personnelles' : 'المعلومات الشخصية'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'fr' ? 'Nom complet *' : 'الاسم الكامل *'}
                  </label>
                  <input
                    type="text"
                    name="clientName"
                    required
                    value={formData.clientName}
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
                    {language === 'fr' ? 'Entreprise' : 'الشركة'}
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Project Information */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {language === 'fr' ? 'Informations du projet' : 'معلومات المشروع'}
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'fr' ? 'Type de projet *' : 'نوع المشروع *'}
                  </label>
                  <select
                    name="projectType"
                    required
                    value={formData.projectType}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">
                      {language === 'fr' ? 'Sélectionnez un type' : 'اختر نوعًا'}
                    </option>
                    <option value="residential">
                      {language === 'fr' ? 'Résidentiel' : 'سكني'}
                    </option>
                    <option value="commercial">
                      {language === 'fr' ? 'Commercial' : 'تجاري'}
                    </option>
                    <option value="industrial">
                      {language === 'fr' ? 'Industriel' : 'صناعي'}
                    </option>
                    <option value="renovation">
                      {language === 'fr' ? 'Rénovation' : 'ترميم'}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'fr' ? 'Produits d\'intérêt' : 'المنتجات المهتم بها'}
                  </label>
                  {formData.selectedProducts.map((productId, index) => (
                    <div key={index} className="flex items-center space-x-2 mb-2">
                      <select
                        value={productId}
                        onChange={(e) => updateProduct(index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">
                          {language === 'fr' ? 'Sélectionnez un produit' : 'اختر منتجًا'}
                        </option>
                        {products.map(product => (
                          <option key={product.id} value={product.id}>
                            {product.name}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => removeProduct(index)}
                        className="p-2 text-red-600 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addProduct}
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{language === 'fr' ? 'Ajouter un produit' : 'إضافة منتج'}</span>
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'fr' ? 'Détails du projet' : 'تفاصيل المشروع'}
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder={language === 'fr' 
                      ? 'Décrivez votre projet, vos besoins spécifiques, le délai souhaité...'
                      : 'صف مشروعك واحتياجاتك المحددة والجدول الزمني المطلوب...'
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center">
              <button
                type="submit"
                disabled={isSubmitted}
                className={`flex items-center space-x-2 px-8 py-3 rounded-lg font-semibold transition-colors ${
                  isSubmitted
                    ? 'bg-green-600 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                <Send className="w-5 h-5" />
                <span>
                  {isSubmitted
                    ? (language === 'fr' ? 'Demande envoyée!' : 'تم إرسال الطلب!')
                    : (language === 'fr' ? 'Envoyer la demande' : 'إرسال الطلب')
                  }
                </span>
              </button>
            </div>
          </form>
        </div>

        {/* Contact Information */}
        <div className="mt-8 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {language === 'fr' ? 'Besoin d\'aide?' : 'تحتاج مساعدة؟'}
          </h3>
          <p className="text-gray-600 mb-4">
            {language === 'fr' 
              ? 'Notre équipe d\'experts est disponible pour vous accompagner dans votre projet.'
              : 'فريق خبرائنا متاح لمساعدتك في مشروعك.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center space-x-2">
              <span className="text-blue-600 font-semibold">
                {language === 'fr' ? 'Téléphone:' : 'الهاتف:'}
              </span>
              <span>+33 1 23 45 67 89</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-blue-600 font-semibold">
                {language === 'fr' ? 'Email:' : 'البريد الإلكتروني:'}
              </span>
              <span>contact@techsecure-pro.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quote;