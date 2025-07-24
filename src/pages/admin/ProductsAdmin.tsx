import React, { useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { Plus, Search, Filter, RefreshCw, Tag, CheckCircle, X } from 'lucide-react';
import { useAdminDataStore } from '../../store/useAdminDataStore';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Toast from '../../components/Toast';
import { useEffect } from 'react';

const productSchema = z.object({
  name: z.string().min(1, 'Le nom est requis'),
  category: z.string().min(1, 'La catégorie est requise'),
  description: z.string().min(1, 'La description est requise'),
  price: z.string().min(1, 'Le prix est requis'),
  image: z
    .any()
    .refine((file) => file?.length > 0, 'L\'image est requise'),
  manual: z.any().optional(),
  guide: z.any().optional(),
  specSheet: z.any().optional(),
});


type ProductFormData = z.infer<typeof productSchema>;
type Product = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: string;
  image: string;
  specs?: Record<string, any>;
  documentation?: string[];
  featured?: boolean;
};

type Category = {
  id: string;
  name: string;
};

const AddProductModal: React.FC<{
  categories: { id: string; name: string}[];
  onAdd: (data: ProductFormData) => void;
  onClose: () => void;
  isLoading: boolean;
}> = ({ categories, onAdd, onClose, isLoading }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
  });

  const onSubmit = (data: ProductFormData) => {
    onAdd(data);
    reset();
  };
const handleView = (product: Product) => {
  console.log('Voir produit', product);
  // Tu peux afficher une modale ici
};

const handleEdit = (product: Product) => {
  console.log('Éditer produit', product);
  // Tu peux ouvrir une modale de modification
};

const handleDelete = async (productId: number) => {
  if (confirm("Voulez-vous vraiment supprimer ce produit ?")) {
    try {
      const res = await fetch(`http://185.183.35.80:3001/api/products/${productId}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error();
setProducts(products => products.filter((p: Product) => p.id !== productId));
      setToast({ type: 'success', message: 'Produit supprimé avec succès !' });
    } catch {
      setToast({ type: 'error', message: 'Erreur lors de la suppression du produit.' });
    }
  }
};

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">Ajouter un produit</h3>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-700">
            <X className="w-6 h-6" />
          </button>
        </div>
     <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
  {/* Nom */}
  <div>
    <label className="block text-sm font-medium text-slate-800 mb-2">Nom *</label>
    <input
      {...register('name')}
      className="block w-full rounded-lg border border-gray-300 py-2 px-3 text-slate-900 focus:border-blue-500 focus:outline-none"
      placeholder="Nom du produit"
    />
    {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
  </div>

  {/* Catégorie */}
  <div>
    <label className="block text-sm font-medium text-slate-800 mb-2">Catégorie *</label>
    <select
      {...register('category')}
      className="block w-full rounded-lg border border-gray-300 py-2 px-3 text-slate-900 focus:border-blue-500 focus:outline-none"
    >
      <option value="">Sélectionner une catégorie</option>
      {categories.filter(c => c.id !== 'all').map((cat) => (
        <option key={cat.id} value={cat.id}>{cat.name}</option>
      ))}
    </select>
    {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>}
  </div>

  {/* Description */}
  <div>
    <label className="block text-sm font-medium text-slate-800 mb-2">Description *</label>
    <textarea
      {...register('description')}
      rows={3}
      className="block w-full rounded-lg border border-gray-300 py-2 px-3 text-slate-900 focus:border-blue-500 focus:outline-none"
      placeholder="Description du produit"
    />
    {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>}
  </div>

  {/* Prix */}
  <div>
    <label className="block text-sm font-medium text-slate-800 mb-2">Prix *</label>
    <input
      {...register('price')}
      className="block w-full rounded-lg border border-gray-300 py-2 px-3 text-slate-900 focus:border-blue-500 focus:outline-none"
      placeholder="Prix du produit"
    />
    {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>}
  </div>

  {/* Image locale */}
  <div>
    <label className="block text-sm font-medium text-slate-800 mb-2">Image *</label>
    <input
      type="file"
      accept="image/*"
      {...register('image')}
      className="block w-full rounded-lg border border-gray-300 py-2 px-3 text-slate-900"
    />
{typeof errors.name?.message === 'string' && (
  <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
)}
  </div>

  {/* Documentation (Checkboxes) */}
  {/* Documentation - Manuel d'installation */}
<div>
  <label className="block text-sm font-medium text-slate-800 mb-2">
    Manuel d'installation
  </label>
  <input
    type="file"
    accept=".pdf,.doc,.docx"
    {...register('manual')}
    className="block w-full rounded-lg border border-gray-300 py-2 px-3 text-slate-900"
  />
</div>

{/* Documentation - Guide de configuration */}
<div>
  <label className="block text-sm font-medium text-slate-800 mb-2">
    Guide de configuration
  </label>
  <input
    type="file"
    accept=".pdf,.doc,.docx"
    {...register('guide')}
    className="block w-full rounded-lg border border-gray-300 py-2 px-3 text-slate-900"
  />
</div>

{/* Documentation - Fiche technique */}
<div>
  <label className="block text-sm font-medium text-slate-800 mb-2">
    Fiche technique
  </label>
  <input
    type="file"
    accept=".pdf,.doc,.docx"
    {...register('specSheet')}
    className="block w-full rounded-lg border border-gray-300 py-2 px-3 text-slate-900"
  />
</div>


  {/* Boutons */}
  <div className="flex justify-end space-x-3">
    <button
      type="button"
      onClick={onClose}
      className="px-4 py-2 text-slate-800 border border-gray-300 rounded-lg hover:bg-gray-50"
    >
      Annuler
    </button>
    <button
      type="submit"
      disabled={isLoading}
      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <CheckCircle className="inline w-4 h-4 mr-2" />
      {isLoading ? 'Ajout...' : 'Ajouter'}
    </button>
  </div>
</form>

      </div>
    </div>
  );
};

export default function ProductsAdmin() {
const { addProduct } = useAdminDataStore();
const [categories, setCategories] = useState<Category[]>([]);
const [products, setProducts] = useState<Product[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Placeholders pour stats, filtres, etc. (à adapter avec logique réelle)
  const stats = {
    totalProducts: products.length,
    categories: new Set(products.map(p => p.category)).size,
    filtered: products.length,
  };
  const searchTerm = '';
  const selectedCategory = 'all';

const handleAddProduct = async (data: ProductFormData) => {
  setIsLoading(true);
  try {
    const response = await fetch('http://185.183.35.80:3001/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...data,
        specs: {}, // ou à compléter
        documentation: [],
        featured: false
      })
    });

    if (!response.ok) throw new Error('Échec de l\'enregistrement');

    await response.json(); // <- tu peux utiliser `result` si besoin

    // ✅ Recharge les produits après ajout
    const refreshed = await fetch('http://185.183.35.80:3001/api/products').then(res => res.json());
    setProducts(refreshed);

    setShowAddModal(false);
    setToast({ type: 'success', message: 'Produit ajouté avec succès !' });
  } catch (e) {
    setToast({ type: 'error', message: 'Erreur lors de l\'ajout du produit.' });
  } finally {
    setIsLoading(false);
  }
};
const handleRefresh = async () => {
  setIsLoading(true);
  try {
    const [productsRes, categoriesRes] = await Promise.all([
      fetch('http://185.183.35.80:3001/api/products'),
      fetch('http://185.183.35.80:3001/api/categories')
    ]);

    if (!productsRes.ok || !categoriesRes.ok) {
      throw new Error('Erreur de chargement des données');
    }

    const productsData = await productsRes.json();
    const categoriesData = await categoriesRes.json();

    setProducts(productsData);
    setCategories(categoriesData);
    setToast({ type: 'success', message: 'Données rafraîchies' });
  } catch (err) {
    console.error(err);
    setToast({ type: 'error', message: 'Erreur lors du rafraîchissement' });
  } finally {
    setIsLoading(false);
  }
};


useEffect(() => {
  fetch('http://185.183.35.80:3001/api/products')
    .then(res => res.json())
    .then(data => setProducts(data))
    .catch(err => {
      console.error('Erreur chargement produits:', err);
      setToast({ type: 'error', message: 'Erreur chargement produits' });
    });
}, []);
useEffect(() => {
  fetch('http://185.183.35.80:3001/api/categories')
    .then(res => res.json())
    .then(data => setCategories(data))
    .catch(err => {
      console.error('Erreur chargement catégories:', err);
      setToast({ type: 'error', message: 'Erreur chargement catégories' });
    });
}, []);

 const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
const [showViewModal, setShowViewModal] = useState(false);
const [showEditModal, setShowEditModal] = useState(false); // à créer si nécessaire

function handleView(product: Product): void {
  setSelectedProduct(product);
  setShowViewModal(true); 
}

function handleEdit(product: Product): void {
  setSelectedProduct(product);
  setShowEditModal(true); 
}

async function handleDelete(id: number): Promise<void> {
  const confirmDelete = window.confirm("Voulez-vous vraiment supprimer ce produit ?");
  if (!confirmDelete) return;

  try {
    const res = await fetch(`http://185.183.35.80:3001/api/products/${id}`, {
      method: 'DELETE',
    });

    if (!res.ok) throw new Error("Erreur lors de la suppression");

    setProducts(products => products.filter(p => p.id !== id));
    setToast({ type: 'success', message: 'Produit supprimé avec succès.' });
  } catch (err) {
    console.error('Erreur suppression produit :', err);
    setToast({ type: 'error', message: 'Erreur lors de la suppression du produit.' });
  }
}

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
            <h2 className="text-3xl font-semibold">Gestion des Produits</h2>
            <button
              onClick={() => setShowAddModal(true)}
              disabled={isLoading}
              className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              <Plus className="inline w-4 h-4 mr-2" />
              {isLoading ? 'Ajout...' : 'Ajouter un produit'}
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
                    placeholder="Rechercher un produit..."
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
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
          <button
  onClick={handleRefresh}
  disabled={isLoading}
  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
>
  <RefreshCw className="w-4 h-4 mr-2" />
  {isLoading ? 'Chargement...' : 'Réinitialiser'}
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
                  <p className="text-sm text-slate-800">Catégories</p>
                  <p className="text-2xl font-bold text-slate-900">{stats.categories}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-xl">
              <div className="flex items-center">
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <Filter className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-slate-800">Filtrés</p>
                  <p className="text-2xl font-bold text-slate-900">{stats.filtered}</p>
                </div>
              </div>
            </div>
          </div>
          {/* Table Section */}
          <div className="bg-white p-6 rounded-xl shadow-xl">
            <div className="overflow-x-auto rounded-xl shadow">
              <table className="min-w-full table-auto rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-gray-100 text-slate-800 uppercase text-sm leading-normal sticky top-0 z-10">
                    <th className="py-3 px-6 text-left">Produit</th>
                    <th className="py-3 px-6 text-left">Catégorie</th>
                    <th className="py-3 px-6 text-left">Prix</th>
                    <th className="py-3 px-6 text-left">Statut</th>
                    <th className="py-3 px-6 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-slate-900 text-sm font-light">
                  {products.map((product, idx) => (
                    <tr key={product.id} className={`border-b border-gray-200 ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-cyan-50 transition-colors`}>
                      <td className="py-3 px-6 text-left whitespace-nowrap">{product.name}</td>
                      <td className="py-3 px-6 text-left">{categories.find(c => c.id === product.category)?.name || product.category}</td>
                      <td className="py-3 px-6 text-left">{product.price}</td>
                      <td className="py-3 px-6 text-left">
                        <span className="bg-green-200 text-green-600 py-1 px-3 rounded-full text-xs">Disponible</span>
                      </td>
                     <td className="py-3 px-6 text-center flex gap-2 justify-center items-center">
  <button
    onClick={() => handleView(product)}
    className="text-blue-600 hover:text-blue-800 transition-colors px-2 py-1 rounded hover:bg-blue-50"
  >
    Voir
  </button>
  <button
    onClick={() => handleEdit(product)}
    className="text-green-600 hover:text-green-800 transition-colors px-2 py-1 rounded hover:bg-green-50"
  >
    Éditer
  </button>
  <button
    onClick={() => handleDelete(product.id)}
    className="text-red-600 hover:text-red-800 transition-colors px-2 py-1 rounded hover:bg-red-50"
  >
    Supprimer
  </button>
</td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          {/* Modale d'ajout */}
          {showAddModal && (
            <AddProductModal
              categories={categories}
              onAdd={handleAddProduct}
              onClose={() => setShowAddModal(false)}
              isLoading={isLoading}
            />
          )}
          {/* Toast */}
          {toast && (
            <Toast 
              type={toast.type}
              message={toast.message}
              onClose={() => setToast(null)}
            />
          )}
        </main>
      </div>
    </div>
  );
}
function setProducts(arg0: (products: any) => any) {
  throw new Error('Function not implemented.');
}

function setToast(arg0: { type: string; message: string; }) {
  throw new Error('Function not implemented.');
}

