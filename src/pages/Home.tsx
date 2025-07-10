import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Home as HomeIcon, Lightbulb, ArrowRight, Users, Award, Globe, Satellite, Network, Zap } from 'lucide-react';
import { Language } from '../types';
import { t } from '../utils/i18n';
import { products } from '../data/products';
import { blogPosts } from '../data/blog';

interface HomeProps {
  language: Language;
}

const Home: React.FC<HomeProps> = ({ language }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const featuredProducts = products.filter(product => product.featured);
  const recentPosts = blogPosts.slice(0, 3);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section with Satellite Waves Animation */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-black text-white overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="satellite-waves absolute top-1/4 left-1/4 w-96 h-96 opacity-20"></div>
          <div className="satellite-waves absolute top-1/2 right-1/4 w-64 h-64 opacity-15" style={{animationDelay: '1s'}}></div>
          <div className="satellite-waves absolute bottom-1/4 left-1/2 w-80 h-80 opacity-10" style={{animationDelay: '2s'}}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            {/* Logo Animation */}
            <div className={`mb-8 transform transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mb-6 satellite-waves">
                <Satellite className="w-12 h-12 text-white" />
              </div>
            </div>

            <h1 className={`text-5xl md:text-7xl font-bold mb-6 transform transition-all duration-1000 delay-300 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-600 bg-clip-text text-transparent">
                AHSat
              </span>
            </h1>
            
            <p className={`text-xl md:text-2xl mb-4 text-cyan-400 font-medium transform transition-all duration-1000 delay-500 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              Satellite Services
            </p>
            
            <p className={`text-lg md:text-xl mb-8 text-gray-300 max-w-3xl mx-auto leading-relaxed transform transition-all duration-1000 delay-700 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              {language === 'fr' 
                ? 'Solutions techniques avancées par satellite : sécurité, domotique, éclairage et connectivité pour l\'avenir'
                : 'حلول تقنية متقدمة عبر الأقمار الصناعية: الأمان والأتمتة المنزلية والإضاءة والاتصال للمستقبل'}
            </p>
            
            <div className={`flex flex-col sm:flex-row gap-4 justify-center transform transition-all duration-1000 delay-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <Link
                to="/catalog"
                className="btn-ahsat-primary inline-flex items-center justify-center space-x-2 text-lg"
              >
                <span>{language === 'fr' ? 'Découvrir nos solutions' : 'اكتشف حلولنا'}</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/quote"
                className="btn-ahsat-secondary inline-flex items-center justify-center text-lg"
              >
                {t('requestQuote', language)}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section with Grid Connections */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 grid-connections opacity-30"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              {language === 'fr' ? 'Nos Domaines d\'Expertise' : 'مجالات خبرتنا'}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {language === 'fr' 
                ? 'Découvrez nos solutions techniques innovantes connectées par satellite pour répondre à tous vos besoins professionnels.'
                : 'اكتشف حلولنا التقنية المبتكرة المتصلة بالأقمار الصناعية لتلبية جميع احتياجاتك المهنية.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card-ahsat p-8 text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{t('security', language)}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {language === 'fr' 
                  ? 'Systèmes de sécurité avancés avec IA, reconnaissance faciale et surveillance satellite.'
                  : 'أنظمة أمان متقدمة مع الذكاء الاصطناعي والتعرف على الوجوه والمراقبة عبر الأقمار الصناعية.'}
              </p>
              <Link to="/catalog" className="text-cyan-600 hover:text-cyan-700 font-semibold flex items-center justify-center space-x-2 group">
                <span>{t('readMore', language)}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="card-ahsat p-8 text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                <HomeIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{t('homeAutomation', language)}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {language === 'fr' 
                  ? 'Solutions domotiques complètes connectées par satellite pour optimiser confort et efficacité.'
                  : 'حلول أتمتة منزلية شاملة متصلة بالأقمار الصناعية لتحسين الراحة والكفاءة.'}
              </p>
              <Link to="/catalog" className="text-green-600 hover:text-green-700 font-semibold flex items-center justify-center space-x-2 group">
                <span>{t('readMore', language)}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="card-ahsat p-8 text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                <Lightbulb className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{t('lighting', language)}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {language === 'fr' 
                  ? 'Éclairage LED intelligent contrôlé à distance via connexion satellite.'
                  : 'إضاءة LED ذكية يتم التحكم بها عن بُعد عبر الاتصال بالأقمار الصناعية.'}
              </p>
              <Link to="/catalog" className="text-yellow-600 hover:text-yellow-700 font-semibold flex items-center justify-center space-x-2 group">
                <span>{t('readMore', language)}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="card-ahsat p-8 text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                <Network className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {language === 'fr' ? 'Réseau Satellite' : 'شبكة الأقمار الصناعية'}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {language === 'fr' 
                  ? 'Connectivité satellite haute performance pour tous vos équipements techniques.'
                  : 'اتصال عالي الأداء بالأقمار الصناعية لجميع معداتك التقنية.'}
              </p>
              <Link to="/catalog" className="text-purple-600 hover:text-purple-700 font-semibold flex items-center justify-center space-x-2 group">
                <span>{t('readMore', language)}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products with Enhanced Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              {language === 'fr' ? 'Solutions Phares' : 'الحلول المميزة'}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {language === 'fr' 
                ? 'Découvrez notre sélection de solutions innovantes, choisies pour leur qualité et leur performance satellite.'
                : 'اكتشف مجموعتنا المختارة من الحلول المبتكرة، المختارة لجودتها وأدائها عبر الأقمار الصناعية.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {featuredProducts.map((product, index) => (
              <div key={product.id} className={`card-ahsat overflow-hidden group transform transition-all duration-500 ${index % 2 === 0 ? 'md:translate-y-8' : ''}`}>
                <div className="relative overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {language === 'fr' ? 'Recommandé' : 'موصى به'}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">{product.name}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                      {product.price}
                    </span>
                    <Link 
                      to={`/catalog`}
                      className="btn-ahsat-primary"
                    >
                      {language === 'fr' ? 'Voir détails' : 'عرض التفاصيل'}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/catalog"
              className="btn-ahsat-secondary inline-flex items-center space-x-2 text-lg"
            >
              <span>{language === 'fr' ? 'Voir toutes nos solutions' : 'عرض جميع حلولنا'}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section with Orbital Animation */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 via-blue-600 to-cyan-700 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="orbital-animation w-full h-full">
            <div className="orbital-ring w-96 h-96"></div>
            <div className="orbital-ring w-64 h-64" style={{animationDuration: '15s', animationDirection: 'reverse'}}></div>
            <div className="orbital-ring w-80 h-80" style={{animationDuration: '20s'}}></div>
          </div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center text-white">
            <div className="group">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-8 h-8" />
              </div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-cyan-100 text-lg">
                {language === 'fr' ? 'Clients Satisfaits' : 'عميل راضٍ'}
              </div>
            </div>
            <div className="group">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-8 h-8" />
              </div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-cyan-100 text-lg">
                {language === 'fr' ? 'Années d\'Expérience' : 'سنة من الخبرة'}
              </div>
            </div>
            <div className="group">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Globe className="w-8 h-8" />
              </div>
              <div className="text-4xl font-bold mb-2">1000+</div>
              <div className="text-cyan-100 text-lg">
                {language === 'fr' ? 'Projets Réalisés' : 'مشروع منجز'}
              </div>
            </div>
            <div className="group">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Satellite className="w-8 h-8" />
              </div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-cyan-100 text-lg">
                {language === 'fr' ? 'Connexion Satellite' : 'اتصال بالأقمار الصناعية'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Blog Posts with Floating Particles */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="floating-particles absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${4 + Math.random() * 2}s`
              }}
            ></div>
          ))}
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              {language === 'fr' ? 'Actualités & Innovations' : 'الأخبار والابتكارات'}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {language === 'fr' 
                ? 'Restez informé des dernières tendances et innovations dans le domaine des solutions techniques par satellite.'
                : 'ابق على اطلاع بأحدث الاتجاهات والابتكارات في مجال الحلول التقنية عبر الأقمار الصناعية.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentPosts.map((post, index) => (
              <article key={post.id} className={`card-ahsat overflow-hidden group transform transition-all duration-500 hover:scale-105 ${index === 1 ? 'md:-translate-y-4' : ''}`}>
                <div className="relative overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-cyan-600 font-semibold bg-cyan-50 px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(post.date).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2 group-hover:text-cyan-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <Link 
                    to={`/blog`}
                    className="text-cyan-600 hover:text-cyan-700 font-semibold text-sm flex items-center space-x-2 group"
                  >
                    <span>{t('readMore', language)}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/blog"
              className="btn-ahsat-secondary inline-flex items-center space-x-2 text-lg"
            >
              <span>{language === 'fr' ? 'Voir toutes les actualités' : 'عرض جميع الأخبار'}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-slate-900 to-black text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="satellite-waves absolute top-1/2 left-1/2 w-96 h-96 opacity-10"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <Zap className="w-16 h-16 text-cyan-400 mx-auto mb-6" />
          </div>
          <h2 className="text-4xl font-bold mb-6">
            {language === 'fr' ? 'Prêt pour l\'avenir?' : 'مستعد للمستقبل؟'}
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            {language === 'fr' 
              ? 'Contactez-nous dès aujourd\'hui pour découvrir comment nos solutions satellite peuvent transformer vos projets.'
              : 'اتصل بنا اليوم لاكتشاف كيف يمكن لحلولنا عبر الأقمار الصناعية أن تحول مشاريعك.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-ahsat-primary text-lg">
              {language === 'fr' ? 'Nous contacter' : 'اتصل بنا'}
            </Link>
            <Link to="/quote" className="btn-ahsat-secondary text-lg">
              {language === 'fr' ? 'Demander un devis' : 'طلب عرض سعر'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;