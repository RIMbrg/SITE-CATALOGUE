import express from 'express';
import cors    from 'cors';
import bodyParser from 'body-parser';
import 'dotenv/config';
import dbConf from './config/config.js';

const app  = express();
const PORT = process.env.PORT || 3001;

/* ---------- test DB au boot ---------- */
import mysql from 'mysql2/promise';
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

app.use(cors());
app.use(bodyParser.json());

/* routes */
app.use('/api/products',    (await import('./routes/products.js')).default);
app.use('/api/news',        (await import('./routes/news.js')).default);
app.use('/api/auth',        (await import('./routes/auth.js')).default);
app.use('/api/categories',  (await import('./routes/categories.js')).default);

/* health-check */
app.get('/health', (_, res) => res.sendStatus(200));

app.listen(PORT, () =>
  console.log(`🚀 Backend lancé sur http://localhost:${PORT}`)
);
