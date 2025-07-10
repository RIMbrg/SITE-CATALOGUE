import React, { useState } from 'react';
import { Calendar, User, ArrowRight, Search } from 'lucide-react';
import { Language } from '../types';
import { t } from '../utils/i18n';
import { blogPosts } from '../data/blog';

interface BlogProps {
  language: Language;
}

const Blog: React.FC<BlogProps> = ({ language }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPost, setSelectedPost] = useState<string | null>(null);

  const categories = ['all', 'Sécurité', 'Domotique', 'Éclairage', 'Innovation'];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const selectedPostData = selectedPost ? blogPosts.find(p => p.id === selectedPost) : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('blog', language)}</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {language === 'fr' 
              ? 'Restez informé des dernières tendances et innovations dans le domaine des solutions techniques.'
              : 'ابق على اطلاع بأحدث الاتجاهات والابتكارات في مجال الحلول التقنية.'}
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
            <div className="flex space-x-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {category === 'all' ? t('all', language) : category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-blue-600 font-semibold">{post.category}</span>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(post.date).toLocaleDateString()}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="flex justify-between items-center">
                  <div className="flex items-center text-sm text-gray-500">
                    <User className="w-4 h-4 mr-1" />
                    {post.author}
                  </div>
                  <button
                    onClick={() => setSelectedPost(post.id)}
                    className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center space-x-1"
                  >
                    <span>{t('readMore', language)}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-lg mb-2">
              {language === 'fr' ? 'Aucun article trouvé' : 'لم يتم العثور على مقالات'}
            </div>
            <p className="text-gray-500">
              {language === 'fr' ? 'Essayez de modifier vos critères de recherche' : 'حاول تعديل معايير البحث'}
            </p>
          </div>
        )}

        {/* Newsletter Signup */}
        <div className="bg-blue-600 rounded-lg p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">
            {language === 'fr' ? 'Restez informé' : 'ابق على اطلاع'}
          </h3>
          <p className="mb-6 text-blue-100">
            {language === 'fr' 
              ? 'Recevez nos derniers articles et actualités directement dans votre boîte email.'
              : 'احصل على أحدث مقالاتنا وأخبارنا مباشرة في بريدك الإلكتروني.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Email"
              className="flex-1 px-4 py-2 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-300 focus:outline-none"
            />
            <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              {t('subscribe', language)}
            </button>
          </div>
        </div>
      </div>

      {/* Blog Post Modal */}
      {selectedPostData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-blue-600 font-semibold">{selectedPostData.category}</span>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(selectedPostData.date).toLocaleDateString()}
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">{selectedPostData.title}</h1>
              
              <div className="flex items-center text-gray-600 mb-6">
                <User className="w-4 h-4 mr-1" />
                <span className="text-sm">{selectedPostData.author}</span>
              </div>

              <img 
                src={selectedPostData.image} 
                alt={selectedPostData.title}
                className="w-full h-64 object-cover rounded-lg mb-6"
              />

              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 leading-relaxed">
                  {selectedPostData.content}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-500">
                      {language === 'fr' ? 'Partager cet article' : 'شارك هذا المقال'}
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      {language === 'fr' ? 'Articles similaires' : 'مقالات مشابهة'}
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

export default Blog;