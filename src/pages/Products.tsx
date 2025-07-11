import React, { useState } from 'react';
import { Search, Filter, Download, Eye, Shield, Home, Zap, Network } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  description: string;
  image: string;
  specs: Record<string, string>;
  documentation: string[];
  brand: string;
}

const Products: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const categories = [
    { id: 'all', name: 'Tous les produits' },
    { id: 'security', name: 'Sécurité Électronique' },
    { id: 'homeAutomation', name: 'Domotique & Automatismes' },
    { id: 'electricity', name: 'Électricité' },
    { id: 'network', name: 'Réseau' }
  ];

  const products: Product[] = [
    // Sécurité Électronique
    {
      id: '1',
      name: 'Alarme Antivol Filaire Pro',
      category: 'security',
      subcategory: 'Alarmes antivol',
      description: 'Système d\'alarme antivol filaire professionnel avec détecteurs de mouvement et d\'ouverture.',
      image: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=800',
      specs: {
        'Protection': 'Jusqu\'à 8 zones',
        'Détecteurs': 'Mouvement + Ouverture',
        'Communication': 'GSM + IP',
        'Alimentation': '220V + Batterie de secours'
      },
      documentation: ['Manuel d\'installation', 'Guide de configuration', 'Fiche technique'],
      brand: 'Hikvision'
    },
    {
      id: '2',
      name: 'Caméra IP HD Extérieure',
      category: 'security',
      subcategory: 'Caméras',
      description: 'Caméra IP haute définition pour surveillance extérieure avec vision nocturne.',
      image: 'https://images.pexels.com/photos/8566472/pexels-photo-8566472.jpeg?auto=compress&cs=tinysrgb&w=800',
      specs: {
        'Résolution': '4K Ultra HD',
        'Vision nocturne': 'Jusqu\'à 30m',
        'Protection': 'IP67',
        'Stockage': 'MicroSD + Cloud'
      },
      documentation: ['Manuel d\'installation', 'Guide de configuration'],
      brand: 'Hikvision'
    },
    {
      id: '3',
      name: 'Contrôle d\'Accès Biométrique',
      category: 'security',
      subcategory: 'Contrôle d\'accès',
      description: 'Système de contrôle d\'accès avec reconnaissance d\'empreintes digitales.',
      image: 'https://images.pexels.com/photos/206784/pexels-photo-206784.jpeg?auto=compress&cs=tinysrgb&w=800',
      specs: {
        'Capacité': '3000 empreintes',
        'Interface': 'Écran tactile',
        'Connexion': 'Ethernet + WiFi',
        'Alimentation': 'PoE'
      },
      documentation: ['Manuel d\'installation', 'Guide de programmation'],
      brand: 'NIVISS'
    },
    // Domotique & Automatismes
    {
      id: '4',
      name: 'Hub Domotique Intelligent',
      category: 'homeAutomation',
      subcategory: 'Gestion automatisée',
      description: 'Centralisez et contrôlez tous vos équipements connectés depuis une interface unique.',
      image: 'https://images.pexels.com/photos/8730896/pexels-photo-8730896.jpeg?auto=compress&cs=tinysrgb&w=800',
      specs: {
        'Protocoles': 'Zigbee, Z-Wave, WiFi, Bluetooth',
        'Compatibilité': '500+ marques',
        'Processeur': 'ARM Cortex A72 Quad-core',
        'Mémoire': '4GB RAM, 32GB Storage'
      },
      documentation: ['Guide d\'installation', 'API Documentation', 'Manuel utilisateur'],
      brand: 'Legrand'
    },
    {
      id: '5',
      name: 'Portail Automatique Premium',
      category: 'homeAutomation',
      subcategory: 'Portails automatiques',
      description: 'Système d\'ouverture automatique pour portail avec télécommande et détection.',
      image: 'https://images.pexels.com/photos/2507010/pexels-photo-2507010.jpeg?auto=compress&cs=tinysrgb&w=800',
      specs: {
        'Charge max': '800kg',
        'Vitesse': '0.4 m/s',
        'Sécurité': 'Détection d\'obstacle',
        'Alimentation': '24V DC'
      },
      documentation: ['Manuel d\'installation', 'Guide de sécurité'],
      brand: 'NIVISS'
    },
    // Électricité
    {
      id: '6',
      name: 'Tableau Électrique Modulaire',
      category: 'electricity',
      subcategory: 'Appareillages',
      description: 'Tableau électrique modulaire avec disjoncteurs différentiels et parafoudres.',
      image: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=800',
      specs: {
        'Modules': '12-24 positions',
        'Protection': 'Differential 30mA',
        'Norme': 'NF C 15-100',
        'Matériau': 'Polycarbonate'
      },
      documentation: ['Guide d\'installation', 'Schéma électrique'],
      brand: 'Legrand'
    },
    {
      id: '7',
      name: 'Éclairage LED Architectural',
      category: 'electricity',
      subcategory: 'Éclairage',
      description: 'Solutions d\'éclairage LED haute performance pour projets architecturaux.',
      image: 'https://images.pexels.com/photos/2507010/pexels-photo-2507010.jpeg?auto=compress&cs=tinysrgb&w=800',
      specs: {
        'Efficacité': '150 lm/W',
        'Température': '2700K - 6500K',
        'Durée de vie': '50,000 heures',
        'Indice IP': 'IP67'
      },
      documentation: ['Catalogue produits', 'Guide d\'installation'],
      brand: 'Legrand'
    },
    // Réseau
    {
      id: '8',
      name: 'Switch Gestionable 24 Ports',
      category: 'network',
      subcategory: 'Matériel actif',
      description: 'Switch réseau gestionable 24 ports Gigabit avec PoE+ pour applications professionnelles.',
      image: 'https://images.pexels.com/photos/8566472/pexels-photo-8566472.jpeg?auto=compress&cs=tinysrgb&w=800',
      specs: {
        'Ports': '24x Gigabit + 4x SFP',
        'PoE+': 'Jusqu\'à 30W par port',
        'Gestion': 'Web + SNMP',
        'Alimentation': 'Redondante'
      },
      documentation: ['Manuel utilisateur', 'Guide de configuration'],
      brand: 'Cisco'
    },
    {
      id: '9',
      name: 'Baie Rack 19" 42U',
      category: 'network',
      subcategory: 'Matériel passif',
      description: 'Baie rack 19 pouces 42U avec panneaux latéraux et portes verrouillables.',
      image: 'https://images.pexels.com/photos/206784/pexels-photo-206784.jpeg?auto=compress&cs=tinysrgb&w=800',
      specs: {
        'Hauteur': '42U (1870mm)',
        'Profondeur': '1000mm',
        'Largeur': '600mm',
        'Charge max': '800kg'
      },
      documentation: ['Guide d\'installation', 'Fiche technique'],
      brand: 'NIVISS'
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const selectedProductData = selectedProduct ? products.find(p => p.id === selectedProduct) : null;

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'security':
        return <Shield className="w-6 h-6" />;
      case 'homeAutomation':
        return <Home className="w-6 h-6" />;
      case 'electricity':
        return <Zap className="w-6 h-6" />;
      case 'network':
        return <Network className="w-6 h-6" />;
      default:
        return <Shield className="w-6 h-6" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'security':
        return 'bg-red-100 text-red-800';
      case 'homeAutomation':
        return 'bg-green-100 text-green-800';
      case 'electricity':
        return 'bg-yellow-100 text-yellow-800';
      case 'network':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Nos Produits</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez notre gamme complète de solutions techniques professionnelles dans les domaines de la sécurité, 
            de la domotique, de l'électricité et des réseaux.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher un produit..."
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
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${getCategoryColor(product.category)}`}>
                    {product.subcategory}
                  </span>
                  <span className="text-sm text-gray-500">{product.brand}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setSelectedProduct(product.id)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Détails</span>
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
            <div className="text-gray-400 text-lg mb-2">Aucun produit trouvé</div>
            <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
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
                  <div className="flex items-center space-x-2 mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(selectedProductData.category)}`}>
                      {selectedProductData.subcategory}
                    </span>
                    <span className="text-sm text-gray-500">Marque: {selectedProductData.brand}</span>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{selectedProductData.description}</p>
                  
                  <h3 className="text-lg font-semibold mb-2">Spécifications</h3>
                  <div className="space-y-2 mb-4">
                    {Object.entries(selectedProductData.specs).map(([key, value]) => (
                      <div key={key} className="flex justify-between">
                        <span className="text-gray-600">{key}:</span>
                        <span className="font-medium">{value}</span>
                      </div>
                    ))}
                  </div>

                  <h3 className="text-lg font-semibold mb-2">Documentation</h3>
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
                      Demander un devis
                    </button>
                    <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                      Contacter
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

export default Products; 