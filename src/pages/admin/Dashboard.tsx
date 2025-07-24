import React, { useEffect, useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { RefreshCw, Search, Filter, Tag } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
}

interface News {
  id: number;
  title: string;
  date: string;
}

interface Category {
  id: string;
  name: string;
}

export default function Dashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [news, setNews] = useState<News[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const searchTerm = '';
  const selectedCategory = 'all';

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [productsRes, newsRes, categoriesRes] = await Promise.all([
        fetch('http://185.183.35.80:3001/api/products'),
        fetch('http://185.183.35.80:3001/api/news'),
        fetch('http://185.183.35.80:3001/api/categories'),
      ]);
      const [productsData, newsData, categoriesData] = await Promise.all([
        productsRes.json(),
        newsRes.json(),
        categoriesRes.json(),
      ]);
      setProducts(productsData);
      setNews(newsData);
      setCategories(categoriesData);
    } catch (err) {
      console.error('Erreur de chargement du dashboard :', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const stats = {
    totalProducts: products.length,
    totalNews: news.length,
    categories: categories.length,
    filtered: products.length,
  };

  return (
    <div className="min-h-screen bg-slate-800 text-white">
      <div className="flex">
        <aside className="w-64 h-screen bg-slate-900 shadow-xl">
          <AdminSidebar />
        </aside>
        <main className="flex-1 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-semibold">Dashboard</h2>
            <button
              onClick={fetchData}
              disabled={isLoading}
              className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              <RefreshCw className="inline w-4 h-4 mr-2" />
              {isLoading ? 'Chargement...' : 'Actualiser'}
            </button>
          </div>

          {/* Statistiques */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white p-6 rounded-xl shadow-xl">
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Tag className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-slate-800">Total Produits</p>
                  <p className="text-2xl font-bold text-slate-900">{stats.totalProducts}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-xl">
              <div className="flex items-center">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Tag className="w-6 h-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-slate-800">Total Actualités</p>
                  <p className="text-2xl font-bold text-slate-900">{stats.totalNews}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-xl">
              <div className="flex items-center">
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <Filter className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-slate-800">Catégories</p>
                  <p className="text-2xl font-bold text-slate-900">{stats.categories}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Aperçu des derniers ajouts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <div className="bg-white p-6 rounded-xl shadow-xl">
              <h4 className="text-lg font-semibold mb-4 text-slate-900">Derniers Produits Ajoutés</h4>
              <ul className="divide-y divide-gray-200">
                {products.slice(-4).reverse().map(p => (
                  <li key={p.id} className="py-2 flex justify-between">
                    <span className="text-slate-900">{p.name}</span>
                    <span className="text-sm text-slate-700">{p.category}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-xl">
              <h4 className="text-lg font-semibold mb-4 text-slate-900">Dernières Actualités</h4>
              <ul className="divide-y divide-gray-200">
                {news.slice(0, 4).map(a => (
                  <li key={a.id} className="py-2">
                    <p className="font-semibold text-slate-900">{a.title}</p>
                    <p className="text-sm text-slate-700">{new Date(a.date).toLocaleDateString()}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
