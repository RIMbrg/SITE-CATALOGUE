const express = require('express');
const router = express.Router();
const db = require('../models/database');

// GET tous les produits
router.get('/', (req, res) => {
  db.query('SELECT * FROM products', (err, results) => {
    if (err) {
      console.error('Erreur DB /api/products :', err);
      return res.status(500).json([]); // Toujours renvoyer un tableau
    }
    if (!Array.isArray(results)) {
      return res.json([]);
    }
    res.json(results);
  });
});

// POST ajouter un produit
router.post('/', (req, res) => {
  const { name, category, description, price, image, specs, documentation, featured } = req.body;

  const productData = {
    name,
    category,
    description,
    price,
    image,
    specs: JSON.stringify(specs || {}),
    documentation: JSON.stringify(documentation || []),
    featured: featured || false
  };

  db.query('INSERT INTO products SET ?', productData, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Erreur lors de l\'insertion' });
    }
    res.json({ success: true, id: result.insertId });
  });
});

module.exports = router;
