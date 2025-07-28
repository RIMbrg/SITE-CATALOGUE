const express = require('express');
const router = express.Router();
const db = require('../models/database');

// GET /api/news
router.get('/', async (req, res) => {
  try {
    const [results] = await db.query('SELECT * FROM news_articles ORDER BY date DESC');
    
    const parsed = results.map(article => ({
      ...article,
      tags: typeof article.tags === 'string' ? JSON.parse(article.tags) : article.tags
    }));

    res.json(parsed);
  } catch (err) {
    console.error('Erreur récupération actualités :', err);
    res.status(500).json([]); // Renvoyer un tableau vide en cas d'erreur
  }
});

// POST /api/news
router.post('/', async (req, res) => {
  try {
    const news = req.body;
    const query = 'INSERT INTO news_articles SET ?';
    
    await db.query(query, [{
      ...news,
      tags: JSON.stringify(news.tags),
      date: new Date()
    }]);
    
    res.json({ success: true });
  } catch (err) {
    console.error('Erreur insertion news :', err);
    res.status(500).json({ error: 'Erreur insertion news' });
  }
});

module.exports = router;
