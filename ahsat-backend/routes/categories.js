const express = require('express');
const router = express.Router();
const db = require('../models/database');

// GET /api/categories
router.get('/', (req, res) => {
  db.query('SELECT * FROM categories', (err, results) => {
    if (err) {
      console.error('Erreur récupération catégories :', err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    res.json(results);
  });
});

module.exports = router;
