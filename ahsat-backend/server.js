const express     = require('express');
const cors        = require('cors');
const bodyParser  = require('body-parser');
require('dotenv').config();
const dbConf      = require('./config/config');
const mysql       = require('mysql2/promise');

const app  = express();
const PORT = process.env.PORT || 3001;

/* ---------- test DB au boot ---------- */
(async () => {
  try {
    const conn = await mysql.createConnection({
      host: dbConf.db.host,
      port: dbConf.db.port,
      user: dbConf.db.user,
      password: dbConf.db.password,
      database: dbConf.db.database
    });
    console.log('🟢 MySQL connecté');
    await conn.end();
  } catch (e) {
    console.error('🔴 MySQL KO →', e.message);
  }
})();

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
