const db = require('../../ahsat-backend/models/database');


const products = [
  {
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

db.query('DELETE FROM products', err => {
  if (err) {
    console.error('❌ Erreur lors du nettoyage de la table :', err.message);
  } else {
    console.log('🧹 Table products vidée.');

products.forEach(product => {
  const sql = 'INSERT INTO products SET ?';
  const data = {
    ...product,
    specs: JSON.stringify(product.specs),
    documentation: JSON.stringify(product.documentation),
  };
  db.query(sql, data, (err, result) => {
    if (err) {
      console.error('Erreur insertion produit:', product.name, err);
    } else {
      console.log('Produit inséré :', product.name);
    }
 });
    });
  }
});
