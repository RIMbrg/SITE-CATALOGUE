import { useState } from 'react';
import { products as initialProducts, categories } from '../data/products';
import { Product, NewsArticle } from '../types';
import { v4 as uuidv4 } from 'uuid';

const initialNews: NewsArticle[] = [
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
  }
];

export function useAdminDataStore() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [news, setNews] = useState<NewsArticle[]>(initialNews);

  function addProduct(product: Omit<Product, 'id'>) {
    setProducts(prev => [
      { ...product, id: uuidv4() },
      ...prev
    ]);
  }

  function updateProduct(id: string, updatedProduct: Product) {
    setProducts(prev => prev.map(p => p.id === id ? updatedProduct : p));
  }

  function deleteProduct(id: string) {
    setProducts(prev => prev.filter(p => p.id !== id));
  }

  function addNews(article: Omit<NewsArticle, 'id' | 'date'>) {
    setNews(prev => [
      { ...article, id: uuidv4(), date: new Date().toISOString() },
      ...prev
    ]);
  }

  function updateNews(id: string, updatedArticle: NewsArticle) {
    setNews(prev => prev.map(n => n.id === id ? updatedArticle : n));
  }

  function deleteNews(id: string) {
    setNews(prev => prev.filter(n => n.id !== id));
  }

  return {
    products,
    categories,
    addProduct,
    updateProduct,
    deleteProduct,
    news,
    addNews,
    updateNews,
    deleteNews
  };
} 