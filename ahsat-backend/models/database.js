const mysql = require('mysql2');
const { db } = require('../config/config');

const connection = mysql.createConnection(db);

connection.connect(err => {
  if (err) {
    console.error('❌ Erreur DB :', err.message);
  } else {
    console.log('✅ Connecté à MySQL');
  }
});

module.exports = connection;
