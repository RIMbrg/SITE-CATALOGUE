const express = require('express');
const router = express.Router();
const db = require('../models/database');

// GET /api/news
router.get('/', (req, res) => {
  db.query('SELECT * FROM news_articles ORDER BY date DESC', (err, results) => {
    if (err) return res.status(500).json({ error: 'Erreur récupération actualités' });

    const parsed = results.map(article => ({
      ...article,
      tags: typeof article.tags === 'string' ? JSON.parse(article.tags) : article.tags
    }));

    res.json(parsed);
  });
});

// POST /api/news
router.post('/', (req, res) => {
  const news = req.body;
  const query = 'INSERT INTO news_articles SET ?';
  db.query(query, {
    ...news,
    tags: JSON.stringify(news.tags),
    date: new Date()
  }, (err) => {
    if (err) return res.status(500).json({ error: 'Erreur insertion news' });
    res.json({ success: true });
  });
});

module.exports = router;
