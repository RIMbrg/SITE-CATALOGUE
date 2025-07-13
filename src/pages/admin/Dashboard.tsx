import React from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { RefreshCw, Search, Filter, Tag, Plus } from 'lucide-react';

export default function Dashboard() {
  // Placeholders pour stats, filtres, etc. (à adapter avec logique réelle)
  const stats = {
    totalProducts: 4,
    totalNews: 2,
    categories: 3,
    filtered: 6,
  };
  const searchTerm = '';
  const selectedCategory = 'all';
  const categories = ['Sécurité', 'Domotique', 'Éclairage'];
  const isLoading = false;

  return (
    <div className="min-h-screen bg-slate-800 text-white">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 h-screen bg-slate-900 shadow-xl">
          <AdminSidebar />
        </aside>
        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-semibold">Dashboard</h2>
            <button
              // onClick={() => ...}
              disabled={isLoading}
              className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              <RefreshCw className="inline w-4 h-4 mr-2" />
              {isLoading ? 'Chargement...' : 'Actualiser'}
            </button>
          </div>
          {/* Filtres et recherche */}
          <div className="bg-white p-6 rounded-xl shadow-xl mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Rechercher..."
                    value={searchTerm}
                    // onChange={...}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="md:w-48">
                <select
                  value={selectedCategory}
                  // onChange={...}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">Toutes les catégories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              <button
                // onClick={() => ...}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 flex items-center"
              >
                <Filter className="w-4 h-4 mr-2" />
                Filtrer
              </button>
            </div>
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
          {/* Contenu principal (KPI, graphiques, tableaux, etc.) */}
          <div className="bg-white p-6 rounded-xl shadow-xl">
            <h3 className="text-lg font-semibold mb-4 text-slate-900">Aperçu du Dashboard</h3>
            {/* Placeholder pour KPI, graphiques, etc. */}
            <div className="h-48 bg-gray-100 rounded mb-6"></div>
            {/* Tableaux ou autres sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
              {/* Product Table */}
              <div className="bg-white p-6 rounded-xl shadow-xl">
                <h4 className="text-lg font-semibold mb-4 text-slate-900">Derniers Produits Ajoutés</h4>
                <ul className="divide-y divide-gray-200">
                  <li className="py-2 flex justify-between">
                    <span className="text-slate-900">Système de Sécurité Avancé Pro X1</span>
                    <span className="text-sm text-slate-700">Security</span>
                  </li>
                  <li className="py-2 flex justify-between">
                    <span className="text-slate-900">Hub Domotique Intelligent Smart Home Pro</span>
                    <span className="text-sm text-slate-700">Domotique</span>
                  </li>
                  <li className="py-2 flex justify-between">
                    <span className="text-slate-900">Éclairage LED Architectural LuxPro</span>
                    <span className="text-sm text-slate-700">Lighting</span>
                  </li>
                  <li className="py-2 flex justify-between">
                    <span className="text-slate-900">Interphone Vidéo Connecté SecureEntry</span>
                    <span className="text-sm text-slate-700">Security</span>
                  </li>
                </ul>
              </div>
              {/* News Section */}
              <div className="bg-white p-6 rounded-xl shadow-xl">
                <h4 className="text-lg font-semibold mb-4 text-slate-900">Dernières Actualités</h4>
                <ul className="divide-y divide-gray-200">
                  <li className="py-2">
                    <p className="font-semibold text-slate-900">Nouvelle gamme de caméras IP Hikvision 4K</p>
                    <p className="text-sm text-slate-700">15/01/2024</p>
                  </li>
                  <li className="py-2">
                    <p className="font-semibold text-slate-900">Participation au Salon de l'Électricité 2024</p>
                    <p className="text-sm text-slate-700">10/01/2024</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
