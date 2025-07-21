import React, { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAdminDataStore } from '../../store/useAdminDataStore';
import { Plus, Trash2, Edit, Eye, X, CheckCircle, Search, Filter, RefreshCw, Calendar, User, Tag } from 'lucide-react';
import Toast from '../../components/Toast';
import AdminSidebar from '../../components/AdminSidebar';

const newsSchema = z.object({
  title: z.string().min(1, 'Le titre est requis'),
  excerpt: z.string().min(1, 'L\'extrait est requis'),
  content: z.string().min(1, 'Le contenu est requis'),
  image: z.string().min(1, 'L\'image est requise'),
  author: z.string().min(1, 'L\'auteur est requis'),
  category: z.enum(['lancement', 'evenement', 'partenariat']),
  tags: z.string().optional(),
});

type NewsFormData = z.infer<typeof newsSchema>;

// Composant Modal pour les détails de l'actualité
const NewsDetailModal: React.FC<{ article: any; onClose: () => void }> = ({ article, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-slate-900">{article.title}</h3>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-700">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <img src={article.image} alt={article.title} className="w-full h-64 object-cover rounded-lg mb-4" />
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-lg mb-2 text-slate-900">Extrait</h4>
                <p className="text-slate-800">{article.excerpt}</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-lg mb-2 text-slate-900">Contenu</h4>
                <p className="text-slate-800 leading-relaxed">{article.content}</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-3 text-slate-900">Informations</h4>
              <div className="space-y-2">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 text-slate-500 mr-2" />
                  <span className="text-sm text-slate-800">{article.date}</span>
                </div>
                <div className="flex items-center">
                  <User className="w-4 h-4 text-slate-500 mr-2" />
                  <span className="text-sm text-slate-800">{article.author}</span>
                </div>
                <div className="flex items-center">
                  <Tag className="w-4 h-4 text-slate-500 mr-2" />
                  <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                    {article.category}
                  </span>
                </div>
              </div>
            </div>
            
            {article.tags && article.tags.length > 0 && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-3 text-slate-900">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag: string, index: number) => (
                    <span key={index} className="text-xs bg-gray-200 text-slate-800 px-2 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Composant Modal de confirmation de suppression
const DeleteConfirmModal: React.FC<{ article: any; onConfirm: () => void; onCancel: () => void }> = ({ article, onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
            <Trash2 className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">Confirmer la suppression</h3>
            <p className="text-slate-800">Cette action est irréversible</p>
          </div>
        </div>
        
        <p className="mb-6 text-slate-800">
          Êtes-vous sûr de vouloir supprimer l'actualité <strong>"{article.title}"</strong> ?
        </p>
        
        <div className="flex justify-end space-x-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-slate-800 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Annuler
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
};

// Composant Modal d'édition
const EditNewsModal: React.FC<{ article: any; onSave: (data: any) => void; onClose: () => void }> = ({ article, onSave, onClose }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NewsFormData>({
    resolver: zodResolver(newsSchema),
    defaultValues: {
      title: article.title,
      excerpt: article.excerpt,
      content: article.content,
      image: article.image,
      author: article.author,
      category: article.category,
      tags: article.tags?.join(', ') || '',
    },
  });

  const onSubmit = (data: NewsFormData) => {
    const updatedArticle = {
      ...article,
      ...data,
      tags: data.tags ? data.tags.split(',').map(tag => tag.trim()) : [],
    };
    onSave(updatedArticle);
  };
const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-slate-900">Modifier l'actualité</h3>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-700">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-800 dark:text-white mb-2">
              Titre *
            </label>
            <input
              {...register('title')}
              className="focus:shadow-primary-outline text-sm leading-5.6 ease-soft block w-full appearance-none rounded-lg border border-solid border-gray-300 dark:bg-slate-850 dark:text-white bg-white bg-clip-padding py-2 px-3 text-slate-900 transition-all placeholder:text-slate-700 focus:border-blue-500 focus:outline-none focus:transition-shadow"
              placeholder="Titre de l'actualité"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-800 dark:text-white mb-2">
              Extrait *
            </label>
            <textarea
              {...register('excerpt')}
              rows={2}
              className="focus:shadow-primary-outline text-sm leading-5.6 ease-soft block w-full appearance-none rounded-lg border border-solid border-gray-300 dark:bg-slate-850 dark:text-white bg-white bg-clip-padding py-2 px-3 text-slate-900 transition-all placeholder:text-slate-700 focus:border-blue-500 focus:outline-none focus:transition-shadow"
              placeholder="Extrait de l'actualité"
            />
            {errors.excerpt && (
              <p className="mt-1 text-sm text-red-600">{errors.excerpt.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-800 dark:text-white mb-2">
              Contenu *
            </label>
            <textarea
              {...register('content')}
              rows={6}
              className="focus:shadow-primary-outline text-sm leading-5.6 ease-soft block w-full appearance-none rounded-lg border border-solid border-gray-300 dark:bg-slate-850 dark:text-white bg-white bg-clip-padding py-2 px-3 text-slate-900 transition-all placeholder:text-slate-700 focus:border-blue-500 focus:outline-none focus:transition-shadow"
              placeholder="Contenu complet de l'actualité"
            />
            {errors.content && (
              <p className="mt-1 text-sm text-red-600">{errors.content.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-800 dark:text-white mb-2">
                URL de l'image *
              </label>
              <input
                {...register('image')}
                className="focus:shadow-primary-outline text-sm leading-5.6 ease-soft block w-full appearance-none rounded-lg border border-solid border-gray-300 dark:bg-slate-850 dark:text-white bg-white bg-clip-padding py-2 px-3 text-slate-900 transition-all placeholder:text-slate-700 focus:border-blue-500 focus:outline-none focus:transition-shadow"
                placeholder="https://example.com/image.jpg"
              />
              {errors.image && (
                <p className="mt-1 text-sm text-red-600">{errors.image.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-800 dark:text-white mb-2">
                Auteur *
              </label>
              <input
                {...register('author')}
                className="focus:shadow-primary-outline text-sm leading-5.6 ease-soft block w-full appearance-none rounded-lg border border-solid border-gray-300 dark:bg-slate-850 dark:text-white bg-white bg-clip-padding py-2 px-3 text-slate-900 transition-all placeholder:text-slate-700 focus:border-blue-500 focus:outline-none focus:transition-shadow"
                placeholder="Nom de l'auteur"
              />
              {errors.author && (
                <p className="mt-1 text-sm text-red-600">{errors.author.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-800 dark:text-white mb-2">
                Catégorie *
              </label>
              <select
                {...register('category')}
                className="focus:shadow-primary-outline text-sm leading-5.6 ease-soft block w-full appearance-none rounded-lg border border-solid border-gray-300 dark:bg-slate-850 dark:text-white bg-white bg-clip-padding py-2 px-3 text-slate-900 transition-all focus:border-blue-500 focus:outline-none focus:transition-shadow"
              >
                <option value="lancement">Lancement</option>
                <option value="evenement">Événement</option>
                <option value="partenariat">Partenariat</option>
              </select>
              {errors.category && (
                <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-800 dark:text-white mb-2">
                Tags (séparés par des virgules)
              </label>
              <input
                {...register('tags')}
                className="focus:shadow-primary-outline text-sm leading-5.6 ease-soft block w-full appearance-none rounded-lg border border-solid border-gray-300 dark:bg-slate-850 dark:text-white bg-white bg-clip-padding py-2 px-3 text-slate-900 transition-all placeholder:text-slate-700 focus:border-blue-500 focus:outline-none focus:transition-shadow"
                placeholder="Tag1, Tag2, Tag3"
              />
            </div>
          </div>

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
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Sauvegarder
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const NewsAdmin: React.FC = () => {
  const { news, addNews, deleteNews, updateNews } = useAdminDataStore();
  const [showForm, setShowForm] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<any>(null);
  const [articleToDelete, setArticleToDelete] = useState<any>(null);
  const [articleToEdit, setArticleToEdit] = useState<any>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error' | 'info'; message: string } | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsFormData>({
    resolver: zodResolver(newsSchema),
  });

  // Filtrage et recherche des actualités
  const filteredNews = useMemo(() => {
    return news.filter(article => {
      const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          article.content.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [news, searchTerm, selectedCategory]);

  // Statistiques
  const stats = useMemo(() => {
    const totalNews = news.length;
    const categories = news.reduce((acc, article) => {
      acc[article.category] = (acc[article.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return { totalNews, categories };
  }, [news]);

  const onSubmit = async (data: NewsFormData) => {
    setIsLoading(true);
    try {
      const newArticle = {
        ...data,
        tags: data.tags ? data.tags.split(',').map(tag => tag.trim()) : [],
      };
      
      addNews(newArticle);
      reset();
      setShowForm(false);
      setToast({ type: 'success', message: 'Actualité ajoutée avec succès!' });
    } catch (error) {
      setToast({ type: 'error', message: 'Erreur lors de l\'ajout de l\'actualité' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = (article: any) => {
    setArticleToDelete(article);
  };

  const confirmDelete = () => {
    if (articleToDelete) {
      deleteNews(articleToDelete.id);
      setArticleToDelete(null);
      setToast({ type: 'success', message: 'Actualité supprimée avec succès!' });
    }
  };

  const handleEdit = (article: any) => {
    setArticleToEdit(article);
  };

  const handleSaveEdit = (updatedArticle: any) => {
    updateNews(updatedArticle.id, updatedArticle);
    setArticleToEdit(null);
    setToast({ type: 'success', message: 'Actualité modifiée avec succès!' });
  };

  const handleViewArticle = (article: any) => {
    setSelectedArticle(article);
  };

  const categories = ['lancement', 'evenement', 'partenariat'];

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
            <h2 className="text-3xl font-semibold text-slate-900">Gestion des Actualités</h2>
            <button
              onClick={() => setShowForm(true)}
              disabled={isLoading}
              className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              <Plus className="inline w-4 h-4 mr-2" />
              {isLoading ? 'Ajout...' : 'Ajouter une actualité'}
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
                    placeholder="Rechercher une actualité..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="md:w-48">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">Toutes les catégories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 flex items-center"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Réinitialiser
              </button>
            </div>
          </div>
          {/* Statistiques */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white p-6 rounded-xl shadow-xl">
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-slate-800">Total Actualités</p>
                  <p className="text-2xl font-bold text-slate-900">{stats.totalNews}</p>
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
                  <p className="text-2xl font-bold text-slate-900">{Object.keys(stats.categories).length}</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-xl">
              <div className="flex items-center">
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <Filter className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-slate-800">Filtrées</p>
                  <p className="text-2xl font-bold text-slate-900">{filteredNews.length}</p>
                </div>
              </div>
            </div>
          </div>
          {/* Table Section */}
          <div className="flex flex-wrap -mx-3">
            <div className="w-full max-w-full px-3">
              <div className="relative flex flex-col min-w-0 break-words bg-white border-0 shadow-xl dark:bg-slate-850 dark:shadow-dark-xl rounded-2xl bg-clip-border">
                {/* Header Section */}
                <div className="p-6 pb-0 mb-0 border-b-0 rounded-t-2xl">
                  <div className="flex flex-wrap -mx-3">
                    <div className="flex items-center flex-none w-1/2 max-w-full px-3">
                      <h6 className="mb-0 dark:text-white">Gestion des Actualités</h6>
                    </div>
                    <div className="flex-none w-1/2 max-w-full px-3 text-right">
                      <button
                        onClick={() => setShowForm(true)}
                        disabled={isLoading}
                        className="inline-block px-8 py-2 mb-0 text-xs font-bold leading-normal text-center text-white align-middle transition-all ease-in bg-gradient-to-tr from-orange-500 to-yellow-400 border-0 rounded-lg shadow-md cursor-pointer bg-150 active:opacity-85 hover:-translate-y-px tracking-tight-rem bg-x-25 hover:shadow-xs disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Plus className="inline w-4 h-4 mr-2" />
                        {isLoading ? 'Ajout...' : 'Ajouter une actualité'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Form Section */}
                {showForm && (
                  <div className="p-6 border-b-0 border-solid">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-800 dark:text-white mb-2">
                          Titre *
                        </label>
                        <input
                          {...register('title')}
                          className="focus:shadow-primary-outline text-sm leading-5.6 ease-soft block w-full appearance-none rounded-lg border border-solid border-gray-300 dark:bg-slate-850 dark:text-white bg-white bg-clip-padding py-2 px-3 text-slate-900 transition-all placeholder:text-slate-700 focus:border-blue-500 focus:outline-none focus:transition-shadow"
                          placeholder="Titre de l'actualité"
                        />
                        {errors.title && (
                          <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-800 dark:text-white mb-2">
                          Extrait *
                        </label>
                        <textarea
                          {...register('excerpt')}
                          rows={2}
                          className="focus:shadow-primary-outline text-sm leading-5.6 ease-soft block w-full appearance-none rounded-lg border border-solid border-gray-300 dark:bg-slate-850 dark:text-white bg-white bg-clip-padding py-2 px-3 text-slate-900 transition-all placeholder:text-slate-700 focus:border-blue-500 focus:outline-none focus:transition-shadow"
                          placeholder="Extrait de l'actualité"
                        />
                        {errors.excerpt && (
                          <p className="mt-1 text-sm text-red-600">{errors.excerpt.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-800 dark:text-white mb-2">
                          Contenu *
                        </label>
                        <textarea
                          {...register('content')}
                          rows={6}
                          className="focus:shadow-primary-outline text-sm leading-5.6 ease-soft block w-full appearance-none rounded-lg border border-solid border-gray-300 dark:bg-slate-850 dark:text-white bg-white bg-clip-padding py-2 px-3 text-slate-900 transition-all placeholder:text-slate-700 focus:border-blue-500 focus:outline-none focus:transition-shadow"
                          placeholder="Contenu complet de l'actualité"
                        />
                        {errors.content && (
                          <p className="mt-1 text-sm text-red-600">{errors.content.message}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-800 dark:text-white mb-2">
                            URL de l'image *
                          </label>
                          <input
                            {...register('image')}
                            className="focus:shadow-primary-outline text-sm leading-5.6 ease-soft block w-full appearance-none rounded-lg border border-solid border-gray-300 dark:bg-slate-850 dark:text-white bg-white bg-clip-padding py-2 px-3 text-slate-900 transition-all placeholder:text-slate-700 focus:border-blue-500 focus:outline-none focus:transition-shadow"
                            placeholder="https://example.com/image.jpg"
                          />
                          {errors.image && (
                            <p className="mt-1 text-sm text-red-600">{errors.image.message}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-slate-800 dark:text-white mb-2">
                            Auteur *
                          </label>
                          <input
                            {...register('author')}
                            className="focus:shadow-primary-outline text-sm leading-5.6 ease-soft block w-full appearance-none rounded-lg border border-solid border-gray-300 dark:bg-slate-850 dark:text-white bg-white bg-clip-padding py-2 px-3 text-slate-900 transition-all placeholder:text-slate-700 focus:border-blue-500 focus:outline-none focus:transition-shadow"
                            placeholder="Nom de l'auteur"
                          />
                          {errors.author && (
                            <p className="mt-1 text-sm text-red-600">{errors.author.message}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-800 dark:text-white mb-2">
                            Catégorie *
                          </label>
                          <select
                            {...register('category')}
                            className="focus:shadow-primary-outline text-sm leading-5.6 ease-soft block w-full appearance-none rounded-lg border border-solid border-gray-300 dark:bg-slate-850 dark:text-white bg-white bg-clip-padding py-2 px-3 text-slate-900 transition-all focus:border-blue-500 focus:outline-none focus:transition-shadow"
                          >
                            <option value="">Sélectionner une catégorie</option>
                            <option value="lancement">Lancement</option>
                            <option value="evenement">Événement</option>
                            <option value="partenariat">Partenariat</option>
                          </select>
                          {errors.category && (
                            <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-slate-800 dark:text-white mb-2">
                            Tags (séparés par des virgules)
                          </label>
                          <input
                            {...register('tags')}
                            className="focus:shadow-primary-outline text-sm leading-5.6 ease-soft block w-full appearance-none rounded-lg border border-solid border-gray-300 dark:bg-slate-850 dark:text-white bg-white bg-clip-padding py-2 px-3 text-slate-900 transition-all placeholder:text-slate-700 focus:border-blue-500 focus:outline-none focus:transition-shadow"
                            placeholder="Tag1, Tag2, Tag3"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end space-x-3">
                        <button
                          type="button"
                          onClick={() => setShowForm(false)}
                          className="inline-block px-6 py-3 font-bold text-center text-slate-700 uppercase align-middle transition-all ease-in bg-transparent border border-slate-700 border-solid rounded-lg shadow-none cursor-pointer leading-pro text-xs hover:-translate-y-px active:shadow-xs hover:border-slate-700 active:bg-slate-700 active:hover:text-slate-700 hover:text-slate-700 tracking-tight-rem hover:bg-transparent hover:opacity-75 hover:shadow-none active:text-white active:hover:bg-transparent"
                        >
                          Annuler
                        </button>
                        <button
                          type="submit"
                          disabled={isLoading}
                          className="inline-block px-6 py-3 font-bold text-center text-white uppercase align-middle transition-all ease-in bg-gradient-to-tr from-orange-500 to-yellow-400 border-0 rounded-lg shadow-md cursor-pointer leading-pro text-xs hover:-translate-y-px active:opacity-85 hover:shadow-xs tracking-tight-rem bg-150 bg-x-25 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <CheckCircle className="inline w-4 h-4 mr-2" />
                          {isLoading ? 'Ajout...' : 'Ajouter l\'actualité'}
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Table Section */}
                <div className="flex-auto p-4">
                  <div className="overflow-x-auto">
                    <table className="items-center w-full mb-0 align-top border-gray-200 text-slate-800">
                      <thead className="align-bottom">
                        <tr>
                          <th className="px-6 py-3 font-bold text-left uppercase align-middle border border-solid border-gray-200 bg-transparent border-b-0 border-l-0 border-r-0 text-xs border-t-0 text-slate-500 opacity-90">
                            Actualité
                          </th>
                          <th className="px-6 py-3 font-bold text-center uppercase align-middle border border-solid border-gray-200 bg-transparent border-b-0 border-l-0 border-r-0 text-xs border-t-0 text-slate-500 opacity-90">
                            Catégorie
                          </th>
                          <th className="px-6 py-3 font-bold text-center uppercase align-middle border border-solid border-gray-200 bg-transparent border-b-0 border-l-0 border-r-0 text-xs border-t-0 text-slate-500 opacity-90">
                            Date
                          </th>
                          <th className="px-6 py-3 font-semibold capitalize align-middle border border-solid border-gray-200 bg-transparent border-b-0 border-l-0 border-r-0 text-xs border-t-0 text-slate-500 opacity-90">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="text-slate-900">
                        {filteredNews.length === 0 ? (
                          <tr>
                            <td colSpan={4} className="text-center py-8 text-gray-500">
                              {searchTerm || selectedCategory !== 'all' 
                                ? 'Aucune actualité trouvée avec ces critères' 
                                : 'Aucune actualité disponible'}
                            </td>
                          </tr>
                        ) : (
                          filteredNews.map((article) => (
                            <tr key={article.id} className="hover:bg-gray-50 transition-colors">
                              <td className="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent">
                                <div className="flex px-2 py-1">
                                  <div>
                                    <img src={article.image} alt={article.title} className="inline-flex items-center justify-center mr-4 text-sm text-white h-9 w-9 max-w-none rounded-xl" />
                                  </div>
                                  <div className="flex flex-col justify-center">
                                    <h6 className="mb-0 text-sm leading-normal dark:text-white">{article.title}</h6>
                                    <p className="mb-0 text-xs leading-tight dark:text-white dark:opacity-60">{article.excerpt}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="p-2 text-center align-middle bg-transparent border-b whitespace-nowrap shadow-transparent">
                                <span className="bg-gradient-to-tl from-green-600 to-teal-400 px-2.5 text-xs rounded-1.8 py-1.2 inline-block whitespace-nowrap text-center align-baseline font-bold uppercase leading-none text-white">
                                  {article.category.toUpperCase()}
                                </span>
                              </td>
                              <td className="p-2 text-center align-middle bg-transparent border-b whitespace-nowrap shadow-transparent">
                                <p className="mb-0 text-xs font-semibold leading-tight dark:text-white dark:opacity-60">
                                  {article.date}
                                </p>
                              </td>
                              <td className="p-2 text-center align-middle bg-transparent border-b whitespace-nowrap shadow-transparent">
                                <div className="flex justify-center space-x-2">
                                  <button
                                    onClick={() => handleViewArticle(article)}
                                    className="text-xs font-semibold leading-tight text-slate-400 hover:text-blue-500 transition-colors p-1"
                                    title="Voir les détails"
                                  >
                                    <Eye className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => handleEdit(article)}
                                    className="text-xs font-semibold leading-tight text-slate-400 hover:text-green-500 transition-colors p-1"
                                    title="Modifier l'actualité"
                                  >
                                    <Edit className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => handleDelete(article)}
                                    className="text-xs font-semibold leading-tight text-slate-400 hover:text-red-500 transition-colors p-1"
                                    title="Supprimer l'actualité"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Modals */}
          {selectedArticle && (
            <NewsDetailModal 
              article={selectedArticle} 
              onClose={() => setSelectedArticle(null)} 
            />
          )}

          {articleToDelete && (
            <DeleteConfirmModal
              article={articleToDelete}
              onConfirm={confirmDelete}
              onCancel={() => setArticleToDelete(null)}
            />
          )}

          {articleToEdit && (
            <EditNewsModal
              article={articleToEdit}
              onSave={handleSaveEdit}
              onClose={() => setArticleToEdit(null)}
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
};

export default NewsAdmin;
