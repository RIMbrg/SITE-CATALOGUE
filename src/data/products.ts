import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Système de Sécurité Avancé Pro X1',
    category: 'security',
    description: 'Système de sécurité intelligent avec reconnaissance faciale et détection d\'intrusion.',
    price: 'Sur devis',
    image: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=800',
    specs: {
      'Résolution': '4K Ultra HD',
      'Vision nocturne': 'Jusqu\'à 30m',
      'Connectivité': 'WiFi 6, Ethernet',
      'Stockage': 'Cloud + Local 2TB',
      'Alimentation': 'PoE+ / 24V'
    },
    documentation: ['Manuel d\'installation', 'Guide de configuration', 'Fiche technique'],
    featured: true
  },
  {
    id: '2',
    name: 'Hub Domotique Intelligent Smart Home Pro',
    category: 'homeAutomation',
    description: 'Centralisez et contrôlez tous vos équipements connectés depuis une interface unique.',
    price: 'À partir de 899€',
    image: 'https://images.pexels.com/photos/8730896/pexels-photo-8730896.jpeg?auto=compress&cs=tinysrgb&w=800',
    specs: {
      'Protocoles': 'Zigbee, Z-Wave, WiFi, Bluetooth',
      'Compatibilité': '500+ marques',
      'Processeur': 'ARM Cortex A72 Quad-core',
      'Mémoire': '4GB RAM, 32GB Storage',
      'Connectivité': 'Ethernet, WiFi 6'
    },
    documentation: ['Guide d\'installation', 'API Documentation', 'Manuel utilisateur'],
    featured: true
  },
  {
    id: '3',
    name: 'Éclairage LED Architectural LuxPro',
    category: 'lighting',
    description: 'Solutions d\'éclairage LED haute performance pour projets architecturaux.',
    price: 'Sur devis',
    image: 'https://images.pexels.com/photos/2507010/pexels-photo-2507010.jpeg?auto=compress&cs=tinysrgb&w=800',
    specs: {
      'Efficacité': '150 lm/W',
      'Température': '2700K - 6500K',
      'Durée de vie': '50,000 heures',
      'Indice IP': 'IP67',
      'Gradation': '0-100% sans scintillement'
    },
    documentation: ['Catalogue produits', 'Guide d\'installation', 'Calculs photométriques'],
    featured: false
  },
  {
    id: '4',
    name: 'Interphone Vidéo Connecté SecureEntry',
    category: 'security',
    description: 'Interphone vidéo avec reconnaissance faciale et contrôle d\'accès intelligent.',
    price: '1,299€',
    image: 'https://images.pexels.com/photos/206784/pexels-photo-206784.jpeg?auto=compress&cs=tinysrgb&w=800',
    specs: {
      'Écran': '7" Full HD tactile',
      'Caméra': '2MP avec vision nocturne',
      'Stockage': 'Cloud + carte SD',
      'Alimentation': '12-24V DC',
      'Installation': 'Saillie ou encastré'
    },
    documentation: ['Manuel d\'installation', 'Guide de programmation'],
    featured: false
  }
];

export const categories = [
  { id: 'all', name: 'Tous les produits', nameAr: 'جميع المنتجات' },
  { id: 'security', name: 'Sécurité', nameAr: 'الأمان' },
  { id: 'homeAutomation', name: 'Domotique', nameAr: 'الأتمتة المنزلية' },
  { id: 'lighting', name: 'Éclairage', nameAr: 'الإضاءة' }
];