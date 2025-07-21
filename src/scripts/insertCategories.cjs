const db = require('../../ahsat-backend/models/database');

const categories = [
  { id: 'security', name: 'Sécurité' },
  { id: 'homeAutomation', name: 'Domotique' },
  { id: 'electricity', name: 'Électricité' },
  { id: 'network', name: 'Réseau' }
];

db.query('DELETE FROM categories', (err) => {
  if (err) {
    console.error("❌ Erreur suppression :", err.message);
    db.end();
    return;
  }

  console.log('🧹 Table categories vidée.');

  categories.forEach(category => {
    db.query('INSERT INTO categories SET ?', category, (err) => {
      if (err) {
        console.error('❌ Erreur insertion :', category.name, err.message);
      } else {
        console.log('📂 Catégorie insérée :', category.name);
      }
    });
  });

  setTimeout(() => {
    db.end();
    console.log("🔌 Connexion MySQL fermée.");
  }, 1000);
});
