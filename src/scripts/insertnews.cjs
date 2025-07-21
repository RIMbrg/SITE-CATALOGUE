const db = require('../../ahsat-backend/models/database');

const news = [
  {
    title: "Nouvelle gamme de caméras IP Hikvision 4K",
    excerpt: "AHSAT lance sa nouvelle gamme de caméras IP haute définition avec technologie de reconnaissance faciale.",
    content: "AHSAT est fier d'annoncer le lancement...",
    image: "https://images.pexels.com/photos/8566472/pexels-photo-8566472.jpeg?auto=compress&cs=tinysrgb&w=800",
    date: new Date(),
    author: "Équipe AHSAT",
    category: "lancement",
    tags: ["Sécurité", "Hikvision", "4K"]
  },
  {
    title: "Participation au Salon de l'Électricité 2024",
    excerpt: "AHSAT sera présent au Salon de l'Électricité...",
    content: "AHSAT participera au Salon...",
    image: "https://images.pexels.com/photos/8730896/pexels-photo-8730896.jpeg?auto=compress&cs=tinysrgb&w=800",
    date: new Date(),
    author: "Équipe AHSAT",
    category: "evenement",
    tags: ["Salon", "Électricité", "Innovation"]
  }
];

// ⚙️ Fonction avec callbacks, comme insertProducts
db.query("DELETE FROM news_articles", err => {
  if (err) {
    console.error("❌ Erreur suppression :", err.message);
    db.end();
    return;
  }

  console.log("🧹 Table news_articles vidée.");

  news.forEach(article => {
    const data = {
      ...article,
      tags: JSON.stringify(article.tags)
    };

    db.query("INSERT INTO news_articles SET ?", data, (err) => {
      if (err) {
        console.error("❌ Erreur insertion :", article.title, err.message);
      } else {
        console.log("📰 News insérée :", article.title);
      }
    });
  });

  // ⏳ Petite temporisation avant fermeture (laisse le temps aux inserts)
  setTimeout(() => {
    db.end();
    console.log("🔌 Connexion MySQL fermée.");
  }, 1000);
});
