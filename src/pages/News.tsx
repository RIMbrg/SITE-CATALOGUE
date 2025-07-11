import React, { useState } from 'react';
import { Calendar, User, Tag, ArrowRight, Search, Filter } from 'lucide-react';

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

const News: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null);

  const categories = [
    { id: 'all', name: 'Toutes les actualités' },
    { id: 'lancement', name: 'Lancements produits' },
    { id: 'evenement', name: 'Événements' },
    { id: 'partenariat', name: 'Partenariats' }
  ];

  const articles: NewsArticle[] = [
    {
      id: '1',
      title: 'Nouvelle gamme de caméras IP Hikvision 4K',
      excerpt: 'AHSAT lance sa nouvelle gamme de caméras IP haute définition avec technologie de reconnaissance faciale.',
      content: 'AHSAT est fier d\'annoncer le lancement de sa nouvelle gamme de caméras IP Hikvision 4K. Ces caméras révolutionnaires intègrent la technologie de reconnaissance faciale et offrent une qualité d\'image exceptionnelle même en conditions de faible luminosité. Disponibles en version intérieure et extérieure, elles s\'adaptent à tous les environnements professionnels.',
      image: 'https://images.pexels.com/photos/8566472/pexels-photo-8566472.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: '2024-01-15',
      author: 'Équipe AHSAT',
      category: 'lancement',
      tags: ['Sécurité', 'Hikvision', '4K']
    },
    {
      id: '2',
      title: 'Participation au Salon de l\'Électricité 2024',
      excerpt: 'AHSAT sera présent au Salon de l\'Électricité de Tunis du 20 au 22 mars 2024.',
      content: 'AHSAT participera au Salon de l\'Électricité de Tunis qui se tiendra du 20 au 22 mars 2024 au Palais des Expositions. Notre équipe présentera ses dernières innovations en matière d\'éclairage LED, de domotique et de solutions de sécurité. Venez nous rencontrer sur le stand A15 pour découvrir nos nouvelles solutions.',
      image: 'https://images.pexels.com/photos/8730896/pexels-photo-8730896.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: '2024-01-10',
      author: 'Équipe AHSAT',
      category: 'evenement',
      tags: ['Salon', 'Électricité', 'Innovation']
    },
    {
      id: '3',
      title: 'Nouveau partenariat avec Legrand Tunisie',
      excerpt: 'AHSAT signe un accord de distribution exclusive avec Legrand pour la région de Sfax.',
      content: 'AHSAT est ravi d\'annoncer la signature d\'un nouveau partenariat stratégique avec Legrand Tunisie. Cet accord nous confère la distribution exclusive des produits Legrand dans la région de Sfax. Cette collaboration renforce notre position de leader dans le domaine de l\'électricité et de la domotique.',
      image: 'https://images.pexels.com/photos/2507010/pexels-photo-2507010.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: '2024-01-05',
      author: 'Équipe AHSAT',
      category: 'partenariat',
      tags: ['Legrand', 'Partenariat', 'Distribution']
    },
    {
      id: '4',
      title: 'Lancement de la gamme domotique NIVISS',
      excerpt: 'Découvrez notre nouvelle gamme de solutions domotiques NIVISS pour la maison connectée.',
      content: 'AHSAT lance sa gamme complète de solutions domotiques NIVISS. Cette gamme comprend des interrupteurs connectés, des thermostats intelligents et des systèmes de contrôle d\'éclairage. Tous ces produits sont compatibles avec les principales plateformes domotiques du marché.',
      image: 'https://images.pexels.com/photos/206784/pexels-photo-206784.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: '2023-12-20',
      author: 'Équipe AHSAT',
      category: 'lancement',
      tags: ['Domotique', 'NIVISS', 'Maison connectée']
    },
    {
      id: '5',
      title: 'Journée technique sur la cybersécurité',
      excerpt: 'AHSAT organise une journée technique dédiée à la cybersécurité des systèmes de surveillance.',
      content: 'AHSAT organise une journée technique spécialisée sur la cybersécurité des systèmes de surveillance. Cette journée s\'adresse aux professionnels du secteur et abordera les bonnes pratiques pour sécuriser les installations de vidéosurveillance contre les cyberattaques.',
      image: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: '2023-12-15',
      author: 'Équipe AHSAT',
      category: 'evenement',
      tags: ['Cybersécurité', 'Formation', 'Sécurité']
    }
  ];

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
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Actualités</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Restez informé des dernières innovations, événements et partenariats d'AHSAT.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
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
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Featured Article */}
        {filteredArticles.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Article à la une</h2>
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative">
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
                </div>
                <div className="p-8">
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
                  <button
                    onClick={() => setSelectedArticle(filteredArticles[0].id)}
                    className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-semibold"
                  >
                    <span>Lire la suite</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.slice(1).map((article) => (
            <div key={article.id} className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
              <img 
                src={article.image} 
                alt={article.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(article.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <User className="w-4 h-4" />
                    <span>{article.author}</span>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{article.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${getCategoryColor(article.category)}`}>
                    {getCategoryName(article.category)}
                  </span>
                  <button
                    onClick={() => setSelectedArticle(article.id)}
                    className="text-blue-600 hover:text-blue-700 text-sm font-semibold"
                  >
                    Lire
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-lg mb-2">Aucune actualité trouvée</div>
            <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
          </div>
        )}
      </div>

      {/* Article Detail Modal */}
      {selectedArticleData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-gray-900">{selectedArticleData.title}</h2>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <img 
                    src={selectedArticleData.image} 
                    alt={selectedArticleData.title}
                    className="w-full h-64 object-cover rounded-lg"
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
        </div>
      )}
    </div>
  );
};

export default News; 