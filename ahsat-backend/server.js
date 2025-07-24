const express     = require('express');
const cors        = require('cors');
const bodyParser  = require('body-parser');
require('dotenv').config();
const dbConf      = require('./config/config');
const mysql       = require('mysql2/promise');

const app  = express();
const PORT = process.env.PORT || 3001;

// Attendre que MySQL soit prêt avant de démarrer Express
(async function waitForMySQL() {
  let retries = 10;
  while (retries) {
    try {
      const conn = await mysql.createConnection(dbConf.db);
      await conn.end();
      console.log('✅ MySQL OK');
      break;
    } catch (e) {
      console.log('⏳ MySQL pas prêt, retry…');
      retries -= 1;
      await new Promise(r => setTimeout(r, 3000));
    }
  }

  app.use(cors());
  app.use(bodyParser.json());

  /* routes */
  app.use('/api/products',    require('./routes/products'));
  app.use('/api/news',        require('./routes/news'));
  app.use('/api/auth',        require('./routes/auth'));
  app.use('/api/categories',  require('./routes/categories'));

  /* health-check */
  app.get('/health', (_, res) => res.sendStatus(200));

  app.listen(PORT, () =>
    console.log(`🚀 Backend lancé sur http://localhost:${PORT}`)
  );
})();
