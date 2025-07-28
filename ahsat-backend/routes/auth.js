const express = require('express');
const router = express.Router();
const db = require('../models/database');
const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/config');

router.post('/login', async (req, res) => {
  try {
    const { login, password } = req.body;

    if (!login || !password) {
      return res.status(400).json({ error: 'Champs manquants' });
    }

    const [results] = await db.query('SELECT * FROM admin_users WHERE login = ?', [login]);

    if (results.length === 0) {
      return res.status(401).json({ error: 'Identifiant invalide' });
    }

    const user = results[0];

    if (user.password !== password) {
      return res.status(401).json({ error: 'Mot de passe incorrect' });
    }

    const token = jwt.sign({ id: user.id, login: user.login }, jwtSecret, { expiresIn: '1d' });

    return res.json({ token });
  } catch (err) {
    console.error('Erreur authentification :', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;
