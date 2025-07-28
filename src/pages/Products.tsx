import React, { useState, useEffect } from 'react';
import { Search, Eye, Download, Shield, Home, Zap, Network } from 'lucide-react';
import img1 from '../assets/1.png';
import img2 from '../assets/2.jpg';
import img4 from '../assets/4.jpg';
import img5 from '../assets/5.jpg';
import imgOIP from '../assets/OIP.jpg';
import { motion } from 'framer-motion';
import { useRef } from 'react';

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

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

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
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.brand || '').toLowerCase().includes(searchTerm.toLowerCase());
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
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Chargement des produits...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* === Hero dynamique === */}
      <div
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
          {/* Sidebar */}
          <aside className="w-full lg:w-64 bg-white rounded-lg shadow-sm p-6 h-fit sticky top-24">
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
          </aside>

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
                const tiltRef = useTilt();
                return (
                  <motion.div
                    key={product.id}
                    ref={tiltRef}
                    variants={{
                      hidden: { opacity: 0, y: 40 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                    }}
                    className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
                    whileHover={{
                      boxShadow: "0 0 32px #2563eb, 0 0 8px #38bdf8",
                      scale: 1.03
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {/* Reveal mask sur l'image */}
                    <motion.div
                      initial={{ clipPath: "inset(0 100% 0 0)" }}
                      whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                      transition={{ duration: 1, ease: "easeInOut" }}
                      viewport={{ once: true }}
                    >
                      <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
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
                            ]
                          }}
                          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                        >
                          <motion.span
                            animate={{ y: [0, -5, 0, 5, 0] }}
                            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                          >
                            <Eye className="w-4 h-4" />
                          </motion.span>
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

      {/* Modale de détails produit animée */}
      {selectedProductData && (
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
