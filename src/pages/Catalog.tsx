import React, { useState } from 'react';
import { Search, Filter, Download, Eye } from 'lucide-react';
import { Language } from '../types';
import { t } from '../utils/i18n';
import { products, categories } from '../data/products';

interface CatalogProps {
  language: Language;
}

const Catalog: React.FC<CatalogProps> = ({ language }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const selectedProductData = selectedProduct ? products.find(p => p.id === selectedProduct) : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('catalog', language)}</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {language === 'fr' 
              ? 'Explorez notre gamme complète de solutions techniques professionnelles.'
              : 'استكشف مجموعتنا الكاملة من الحلول التقنية المهنية.'}
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t('search', language)}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="text-gray-400 w-5 h-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {language === 'fr' ? category.name : category.nameAr}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-blue-600 font-semibold">
                    {language === 'fr' ? t(product.category, language) : t(product.category, language)}
                  </span>
                  {product.featured && (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                      {language === 'fr' ? 'Recommandé' : 'موصى به'}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-bold text-blue-600">{product.price}</span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setSelectedProduct(product.id)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
                  >
                    <Eye className="w-4 h-4" />
                    <span>{language === 'fr' ? 'Détails' : 'التفاصيل'}</span>
                  </button>
                  <button className="bg-gray-100 hover:bg-gray-200 text-gray-600 px-4 py-2 rounded-lg transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-lg mb-2">
              {language === 'fr' ? 'Aucun produit trouvé' : 'لم يتم العثور على منتجات'}
            </div>
            <p className="text-gray-500">
              {language === 'fr' ? 'Essayez de modifier vos critères de recherche' : 'حاول تعديل معايير البحث'}
            </p>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      {selectedProductData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-gray-900">{selectedProductData.name}</h2>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <img 
                    src={selectedProductData.image} 
                    alt={selectedProductData.name}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
                <div>
                  <p className="text-gray-600 mb-4">{selectedProductData.description}</p>
                  <div className="text-2xl font-bold text-blue-600 mb-4">{selectedProductData.price}</div>
                  
                  <h3 className="text-lg font-semibold mb-2">
                    {language === 'fr' ? 'Spécifications' : 'المواصفات'}
                  </h3>
                  <div className="space-y-2 mb-4">
                    {Object.entries(selectedProductData.specs).map(([key, value]) => (
                      <div key={key} className="flex justify-between">
                        <span className="text-gray-600">{key}:</span>
                        <span className="font-medium">{value}</span>
                      </div>
                    ))}
                  </div>

                  <h3 className="text-lg font-semibold mb-2">
                    {language === 'fr' ? 'Documentation' : 'الوثائق'}
                  </h3>
                  <div className="space-y-1 mb-6">
                    {selectedProductData.documentation.map((doc, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Download className="w-4 h-4 text-blue-600" />
                        <span className="text-blue-600 hover:underline cursor-pointer">{doc}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex space-x-2">
                    <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors">
                      {language === 'fr' ? 'Demander un devis' : 'طلب عرض سعر'}
                    </button>
                    <button className="bg-gray-100 hover:bg-gray-200 text-gray-600 px-4 py-2 rounded-lg transition-colors">
                      {language === 'fr' ? 'Contacter' : 'اتصل'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Catalog;