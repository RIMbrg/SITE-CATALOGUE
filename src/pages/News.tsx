
import React, { useState, useEffect } from 'react';
import { Calendar, User, Tag, ArrowRight, Search, Filter } from 'lucide-react';
import newsJpg from '../assets/news.jpg';
import { motion } from 'framer-motion';
import { useRef } from 'react';

interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  category: 'lancement' | 'evenement' | 'partenariat';
  tags: string[];
}

// Hook tilt 3D
function useTilt() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleMouseMove = (e: MouseEvent) => {
      const { left, top, width, height } = el.getBoundingClientRect();
      const x = (e.clientX - left) / width;
      const y = (e.clientY - top) / height;
      el.style.transform = `rotateY(${(x - 0.5) * 20}deg) rotateX(${(0.5 - y) * 20}deg) scale(1.04)`;
    };
    const handleMouseLeave = () => {
      el.style.transform = "";
    };
    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);
  return ref;
}

const News: React.FC = () => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null);

  const categories = [
    { id: 'all', name: 'Toutes les actualités' },
    { id: 'lancement', name: 'Lancements produits' },
    { id: 'evenement', name: 'Événements' },
    { id: 'partenariat', name: 'Partenariats' }
  ];

  // 🔁 Chargement des actualités depuis le backend
  useEffect(() => {
    fetch('http://185.183.35.80:3001/api/news')
      .then(res => res.json())
      .then(data => setArticles(data))
      .catch(err => console.error('Erreur chargement actualités:', err));
  }, []);

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const selectedArticleData = selectedArticle ? articles.find(a => a.id === selectedArticle) : null;

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'lancement':
        return 'bg-blue-100 text-blue-800';
      case 'evenement':
        return 'bg-green-100 text-green-800';
      case 'partenariat':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'lancement':
        return 'Lancement produit';
      case 'evenement':
        return 'Événement';
      case 'partenariat':
        return 'Partenariat';
      default:
        return category;
    }
  };

  return (
 <div className="min-h-screen bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

    {/* === En-tête Hero === */}
    <div
      className="relative h-72 bg-cover bg-center rounded-xl shadow-md mb-12 overflow-hidden"
      style={{ backgroundImage: `url(${newsJpg})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
        <motion.h1
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-bold"
        >
          Actualités
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-2 text-sm md:text-base text-gray-100"
        >
          Accueil / <span className="font-semibold text-white">Actualités</span>
        </motion.p>
      </div>
    </div>

    {/* === Intro Description === */}
    <motion.div
      className="text-center mb-12"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
        Suivez nos dernières actualités : annonces de nouveaux produits, événements professionnels et partenariats stratégiques.
      </p>
    </motion.div>

        {/* Search and Filter */}
        <motion.div
          className="bg-white p-6 rounded-lg shadow-sm mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher une actualité..."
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
                {categories.map((category, i) => (
                  <motion.option
                    key={category.id}
                    value={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                  >
                    {category.name}
                  </motion.option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Featured Article */}
        {filteredArticles.length > 0 && (
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Article à la une</h2>
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <motion.div
                  className="relative"
                  initial={{ clipPath: "inset(0 100% 0 0)" }}
                  whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                  viewport={{ once: true }}
                >
                  <img 
                    src={filteredArticles[0].image} 
                    alt={filteredArticles[0].title}
                    className="w-full h-64 lg:h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      À la une
                    </span>
                  </div>
                </motion.div>
                <motion.div
                  className="p-8"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(filteredArticles[0].date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{filteredArticles[0].author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Tag className="w-4 h-4" />
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(filteredArticles[0].category)}`}>
                        {getCategoryName(filteredArticles[0].category)}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{filteredArticles[0].title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{filteredArticles[0].excerpt}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {filteredArticles[0].tags.map(tag => (
                      <span key={tag} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <motion.button
                    onClick={() => setSelectedArticle(filteredArticles[0].id)}
                    className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-semibold"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.97 }}
                    animate={{
                      boxShadow: [
                        "0 0 0px #2563eb",
                        "0 0 16px #2563eb",
                        "0 0 0px #2563eb"
                      ]
                    }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  >
                    <span>Lire la suite</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Articles Grid animée */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } }
          }}
        >
          {filteredArticles.slice(1).map((article, idx) => {
            const tiltRef = useTilt();
            return (
              <motion.div
                key={article.id}
                ref={tiltRef}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                }}
                className="bg-white rounded-md shadow hover:shadow-md transition overflow-hidden"
                whileHover={{
                  boxShadow: "0 0 32px #2563eb, 0 0 8px #38bdf8",
                  scale: 1.03
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Reveal mask sur l'image */}
                <motion.div
                  className="relative"
                  initial={{ clipPath: "inset(0 100% 0 0)" }}
                  whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                  viewport={{ once: true }}
                >
                  <img src={article.image} alt={article.title} className="w-full h-40 object-cover" />
                  {/* Badge date flottant */}
                  <motion.div
                    className="absolute top-2 left-2 bg-white px-3 py-1 text-xs font-bold text-gray-700 shadow rounded"
                    animate={{ y: [0, -8, 0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  >
                    {new Date(article.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }).toUpperCase()}
                  </motion.div>
                </motion.div>
                <div className="p-4">
                  <h3 className="text-base font-bold text-gray-800 mb-2">{article.title}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-3">{article.excerpt}</p>
                  <div className="flex justify-between items-center">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getCategoryColor(article.category)}`}>
                      {getCategoryName(article.category)}
                    </span>
                    <motion.button
                      onClick={() => setSelectedArticle(article.id)}
                      className="text-sm text-blue-600 hover:underline"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.97 }}
                      animate={{
                        boxShadow: [
                          "0 0 0px #2563eb",
                          "0 0 16px #2563eb",
                          "0 0 0px #2563eb"
                        ]
                      }}
                      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    >
                      Lire
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-lg mb-2">Aucune actualité trouvée</div>
            <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
          </div>
        )}
      </div>

      {/* Article Detail Modal animé */}
      {selectedArticleData && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 40 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        >
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                {/* Reveal mask sur le titre */}
                <motion.h2
                  initial={{ clipPath: "inset(0 100% 0 0)" }}
                  animate={{ clipPath: "inset(0 0% 0 0)" }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                  className="text-2xl font-bold text-gray-900"
                >
                  {selectedArticleData.title}
                </motion.h2>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  {/* Zoom sur l'image */}
                  <motion.img
                    src={selectedArticleData.image}
                    alt={selectedArticleData.title}
                    className="w-full h-64 object-cover rounded-lg"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <div>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(selectedArticleData.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{selectedArticleData.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Tag className="w-4 h-4" />
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(selectedArticleData.category)}`}>
                        {getCategoryName(selectedArticleData.category)}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6 leading-relaxed">{selectedArticleData.content}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedArticleData.tags.map(tag => (
                      <span key={tag} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-2">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors">
                      Partager
                    </button>
                    <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                      Imprimer
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default News; 