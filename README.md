# AHSAT

## Présentation du projet
AHSAT est une application web moderne dédiée aux solutions techniques professionnelles par satellite : sécurité, domotique, éclairage et connectivité. Le site propose un catalogue de produits, un espace client, un blog d’actualités, des demandes de devis et un formulaire de contact, le tout multilingue (français/arabe).

## Structure du projet

```
AHSAT/
├── src/
│   ├── App.tsx                # Point d’entrée principal, gestion du routage
│   ├── components/            # Composants réutilisables (Header, Footer, LanguageToggle)
│   ├── data/                  # Données statiques (produits, articles de blog)
│   ├── pages/                 # Pages principales du site
│   ├── types/                 # Types TypeScript (produits, blog, utilisateur...)
│   ├── utils/                 # Utilitaires (i18n pour la traduction)
│   └── index.css, main.tsx    # Styles et bootstrap React
```

## Navigation et pages principales

La navigation est gérée par React Router et se retrouve dans le composant `Header`. Les pages principales sont :

- **Accueil (`/`)** : Présentation de l’entreprise, domaines d’expertise, produits phares, articles récents.
- **Catalogue (`/catalog`)** : Liste filtrable et recherchable de tous les produits, fiche détaillée par modal.
- **Demandes de devis (`/quote`)** : Formulaire pour demander un devis personnalisé.
- **À propos (`/about`)** : Présentation de l’entreprise, valeurs, équipe, partenaires.
- **Blog / Actualités (`/blog`)** : Articles d’actualité sur la sécurité, la domotique, l’éclairage, etc.
- **Espace Client (`/client-space`)** : Accès réservé aux clients pour suivre leurs demandes, documents, etc.
- **Contact (`/contact`)** : Coordonnées, bureaux, horaires, formulaire de contact.

## Détail du contenu des pages

### Accueil
- Hero animé avec logo, slogan, boutons d’action (catalogue, devis)
- Présentation des domaines : Sécurité, Domotique, Éclairage, Réseau Satellite
- Produits phares (sélection dynamique)
- Derniers articles du blog

### Catalogue
- Recherche et filtres par catégorie
- Affichage en grille des produits (nom, image, description, prix, badge recommandé)
- Modal de détail : spécifications, documentation, actions (devis, contact)

### Devis
- Formulaire complet (nom, email, téléphone, société, type de projet, produits, message)
- Suivi du statut de la demande (en attente, en cours, envoyé)

### À propos
- Présentation de l’entreprise, historique, équipe, partenaires

### Blog
- Liste d’articles avec image, titre, extrait, date, auteur, catégorie
- Page de détail pour chaque article

### Espace Client
- Accès sécurisé (non détaillé ici)
- Suivi des demandes, documents, informations personnalisées

### Contact
- Coordonnées (adresse, téléphone, email)
- Carte de localisation (statique)
- Liste des bureaux (Paris, Lyon, Marseille)
- Formulaire de contact (nom, email, téléphone, sujet, message)

## Navigation
- Barre de navigation principale (Header) avec liens vers toutes les pages
- Changement de langue (français/arabe)
- Responsive : menu mobile
- Pied de page (Footer) : liens rapides, catégories, contact, newsletter, réseaux sociaux

## Types principaux (TypeScript)
- `Product` : id, nom, catégorie, description, prix, image, specs, documentation, featured
- `BlogPost` : id, titre, extrait, contenu, image, date, auteur, catégorie
- `QuoteRequest` : id, client, email, téléphone, société, type de projet, produits, message, statut, date
- `User` : id, nom, email, rôle, société

## Internationalisation
- Système de traduction simple (français/arabe) via utilitaire `i18n.ts`
- Toutes les pages et composants principaux sont traduits

## Technologies utilisées
- React 18, TypeScript, React Router, TailwindCSS, Lucide React (icônes)
- Vite (build), ESLint, PostCSS

---

*Ce projet est conçu pour offrir une expérience professionnelle, moderne et multilingue dans le domaine des solutions techniques par satellite.*
