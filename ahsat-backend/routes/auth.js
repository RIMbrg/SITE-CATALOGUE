const express = require('express');
const router = express.Router();
const db = require('../models/database');
const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/config');

router.post('/login', (req, res) => {
  const { login, password } = req.body;

  if (!login || !password) {
    return res.status(400).json({ error: 'Champs manquants' });
  }

  db.query('SELECT * FROM admin_users WHERE login = ?', [login], (err, results) => {
    if (err) return res.status(500).json({ error: 'Erreur serveur' });

    if (results.length === 0) {
      return res.status(401).json({ error: 'Identifiant invalide' });
    }

    const user = results[0];

    if (user.password !== password) {
      return res.status(401).json({ error: 'Mot de passe incorrect' });
    }

    const token = jwt.sign({ id: user.id, login: user.login }, jwtSecret, { expiresIn: '1d' });

    return res.json({ token });
  });
});

module.exports = router;
