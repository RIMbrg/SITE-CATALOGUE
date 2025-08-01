import React, { useState, useEffect } from 'react';
import { Search, Eye, Download, Shield, Home, Zap, Network } from 'lucide-react';
import img1 from '../assets/1.png';
import img2 from '../assets/2.jpg';
import img4 from '../assets/4.jpg';
import img5 from '../assets/5.jpg';
import imgOIP from '../assets/OIP.jpg';
import { motion, useAnimation } from 'framer-motion';
import { useRef } from 'react';

interface Product {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  description: string;
  image: string;
  price: string;
  specs: Record<string, string>;
  documentation: string[];
  brand?: string;
}

const categories = [
  { id: 'all', name: 'Tous les produits' },
  { id: 'security', name: 'Sécurité Électronique' },
  { id: 'homeAutomation', name: 'Domotique & Automatismes' },
  { id: 'electricity', name: 'Électricité' },
  { id: 'network', name: 'Réseau' }
];

const categoryImages: Record<string, string> = {
  security: img1,
  homeAutomation: img2,
  electricity: img4,
  network: img5,
  all: imgOIP,
};

// Hook tilt 3D (déjà présent)
function useTilt() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      element.style.transform = `perspective(1000px) rotateX(${y * -0.05}deg) rotateY(${x * 0.05}deg) scale3d(1.05, 1.05, 1.05)`;
    };

    const handleMouseLeave = () => {
      if (!element) return;
      element.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    };

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return ref;
}

// Hook parallax pour le Hero
function useParallax(ref: React.RefObject<HTMLDivElement>) {
  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const y = window.scrollY;
      ref.current.style.backgroundPosition = `center ${y * 0.2}px`;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [ref]);
}

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const heroRef = useRef<HTMLDivElement>(null);
  useParallax(heroRef);

  useEffect(() => {
    fetch('http://185.183.35.80:3001/api/products')
      .then(res => res.json())
      .then(data => {
        const parsed = data.map((p: any) => ({
          ...p,
          specs: typeof p.specs === 'string' ? JSON.parse(p.specs) : p.specs,
          documentation: typeof p.documentation === 'string' ? JSON.parse(p.documentation) : p.documentation,
        }));
        setProducts(parsed);
      })
      .catch(err => console.error('Erreur chargement produits:', err))
      .finally(() => setLoading(false));
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesSearch =
      (product.name && product.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
      ((product.brand || '').toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const selectedProductData = selectedProduct ? products.find(p => p.id === selectedProduct) : null;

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

  const currentCategory = categories.find(c => c.id === selectedCategory);

  if (loading) {
    // Skeleton loading
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        <div className="w-full max-w-7xl px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-sm p-6 animate-pulse">
              <div className="w-full h-48 bg-gray-200 rounded mb-4" />
              <div className="h-6 bg-gray-200 rounded w-2/3 mb-2" />
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-2" />
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-4" />
              <div className="h-10 bg-gray-200 rounded w-full" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* === Hero dynamique avec parallax === */}
      <div
        ref={heroRef}
        className="relative bg-cover bg-center h-64 mb-8"
        style={{ backgroundImage: `url(${categoryImages[selectedCategory]})` }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
          <motion.h1
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-bold"
          >
            {currentCategory?.name || 'Nos Produits'}
          </motion.h1>
          <motion.div
            className="mt-4 flex flex-wrap justify-center gap-6 text-sm font-semibold tracking-wide uppercase"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.1 } }
            }}
          >
            {categories.map((cat, i) => (
              <motion.button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 transition-colors ${
                  selectedCategory === cat.id
                    ? 'text-orange-400 border-b-2 border-orange-400'
                    : 'text-white hover:text-cyan-400'
                }`}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.4, delay: i * 0.05 } }
                }}
              >
                {cat.name}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* === Contenu principal === */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar animé */}
          <motion.aside
            className="w-full lg:w-64 bg-white rounded-lg shadow-sm p-6 h-fit sticky top-24"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Catégories</h2>
            <ul className="space-y-2">
              {categories.map(cat => (
                <li key={cat.id}>
                  <button
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex items-start text-left gap-2 px-4 py-2 w-full rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                      selectedCategory === cat.id
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.aside>

          {/* Produits */}
          <main className="flex-1">
            {/* Search */}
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
              </div>
            </div>

            {/* Grille des produits animée */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.12 } }
              }}
            >
              {filteredProducts.map((product, idx) => {
                return (
                  <motion.div
                    key={product.id}
                    variants={{
                      hidden: { opacity: 0, y: 40 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                    }}
                    className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
                    whileHover={{
                      boxShadow: "0 0 32px #2563eb, 0 0 8px #38bdf8",
                      scale: 1.04,
                      rotateY: 8,
                      rotateX: -4
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {/* Reveal mask sur l'image + zoom au hover */}
                    <motion.div
                      initial={{ clipPath: "inset(0 100% 0 0)" }}
                      whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                      transition={{ duration: 1, ease: "easeInOut" }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.08 }}
                      className="overflow-hidden"
                    >
                      <img src={product.image} alt={product.name} className="w-full h-48 object-cover transition-transform duration-500" />
                    </motion.div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-gray-500">
                          {categories.find(c => c.id === product.category)?.name}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {product.name}
                      </h3>
                      {/* Reveal mask sur la description */}
                      <motion.p
                        className="text-gray-600 text-sm mb-4 line-clamp-2"
                        initial={{ clipPath: "inset(0 100% 0 0)" }}
                        whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                        transition={{ duration: 1, ease: "easeInOut", delay: 0.2 }}
                        viewport={{ once: true }}
                      >
                        {product.description}
                      </motion.p>
                      <div className="flex space-x-2">
                        <motion.button
                          onClick={() => setSelectedProduct(product.id)}
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2 ripple"
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.97 }}
                          animate={{
                            boxShadow: [
                              "0 0 0px #2563eb",
                              "0 0 16px #2563eb",
                              "0 0 0px #2563eb"
                            ],
                            scale: [1, 1.05, 1]
                          }}
                          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                        >
                          <Eye className="w-4 h-4" />
                          <span>Détails</span>
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Aucun résultat */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 text-lg mb-2">Aucun produit trouvé</div>
                <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Modale de détails produit animée (slide-in) */}
      {selectedProductData && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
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
                  {selectedProductData.name}
                </motion.h2>
                <button onClick={() => setSelectedProduct(null)} className="text-gray-400 hover:text-gray-600">✕</button>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  {/* Zoom sur l'image */}
                  <motion.img
                    src={selectedProductData.image}
                    alt={selectedProductData.name}
                    className="w-full h-64 object-cover rounded-lg"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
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
        </motion.div>
      )}
    </div>
  );
};

export default Products;
