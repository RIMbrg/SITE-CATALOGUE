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

async function insertNews() {
  console.log("✅ Connexion à MySQL");

  await db.query("DELETE FROM news_articles");

  console.log("🧹 Table news_articles vidée.");

  for (const article of news) {
    await db.query("INSERT INTO news_articles SET ?", {
      ...article,
      tags: JSON.stringify(article.tags)
    });
    console.log(`📰 News insérée : ${article.title}`);
  }

  db.end();
}

insertNews();
