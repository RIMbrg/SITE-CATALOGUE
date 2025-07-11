# AHSAT

## Présentation du projet
AHSAT est une application web moderne dédiée aux solutions techniques professionnelles par satellite : sécurité, domotique, éclairage et connectivité. Le site propose un catalogue de produits, des actualités, des informations sur l'entreprise et un formulaire de contact, le tout avec une interface moderne et responsive.

## Structure du projet

```
AHSAT/
├── src/
│   ├── App.tsx                # Point d'entrée principal, gestion du routage
│   ├── components/            # Composants réutilisables (Header, Footer)
│   ├── data/                  # Données statiques (produits)
│   ├── pages/                 # Pages principales du site
│   ├── types/                 # Types TypeScript (produits)
│   ├── utils/                 # Utilitaires
│   └── index.css, main.tsx    # Styles et bootstrap React
```

## Navigation et pages principales

La navigation est gérée par React Router et se retrouve dans le composant `Header`. Les pages principales sont :

- **Accueil (`/`)** : Présentation de l'entreprise, domaines d'expertise, produits phares, actualités récentes.
- **Produits (`/products`)** : Liste des produits par catégorie avec descriptions détaillées.
- **À propos (`/about`)** : Présentation de l'entreprise, valeurs, équipe, partenaires.
- **Actualités (`/news`)** : Articles d'actualité sur la sécurité, la domotique, l'éclairage, etc.
- **Contact (`/contact`)** : Coordonnées, formulaire de contact.

## Détail du contenu des pages

### Accueil
- Hero animé avec logo, slogan, boutons d'action
- Présentation des domaines : Sécurité, Domotique, Éclairage, Réseau Satellite
- Produits phares (sélection dynamique)
- Dernières actualités

### Produits
- Affichage par catégories : Sécurité Électronique, Domotique & Automatismes, Électricité, Réseau
- Descriptions détaillées de chaque produit
- Interface moderne avec animations

### À propos
- Présentation de l'entreprise, historique, équipe, partenaires
- Design moderne avec sections animées

### Actualités
- Liste d'articles avec image, titre, extrait, date, auteur, catégorie
- Page de détail pour chaque article

### Contact
- Coordonnées (adresse, téléphone, email)
- Formulaire de contact (nom, email, téléphone, sujet, message)
- Design moderne avec animations

## Navigation
- Barre de navigation principale (Header) avec liens vers toutes les pages
- Responsive : menu mobile avec hamburger
- Pied de page (Footer) : liens rapides, catégories, contact, réseaux sociaux

## Types principaux (TypeScript)
- `Product` : id, nom, catégorie, description, prix, image, specs, documentation, featured

## Technologies utilisées
- **Frontend** : React 18, TypeScript, React Router
- **Styling** : TailwindCSS, CSS personnalisé avec animations
- **Icônes** : Lucide React
- **Build** : Vite
- **Linting** : ESLint
- **PostCSS** : Configuration pour TailwindCSS

## Fonctionnalités principales

### Design moderne
- Interface utilisateur moderne avec animations fluides
- Design responsive pour tous les appareils
- Thème sombre avec accents cyan
- Animations CSS personnalisées

### Performance
- Build optimisé avec Vite
- Code splitting automatique
- Images optimisées
- Chargement rapide des pages

### Accessibilité
- Navigation au clavier
- Contrastes appropriés
- Structure sémantique HTML
- Responsive design

## Installation et développement

```bash
# Installation des dépendances
npm install

# Démarrage du serveur de développement
npm run dev

# Build pour la production
npm run build

# Prévisualisation du build
npm run preview
```

## Structure des composants

### Header
- Navigation principale responsive
- Logo animé
- Menu mobile avec hamburger

### Footer
- Liens rapides vers les pages
- Informations de contact
- Réseaux sociaux
- Design avec animations

### Pages
- **Home** : Page d'accueil avec hero et sections
- **About** : À propos de l'entreprise
- **Products** : Catalogue des produits
- **News** : Actualités et blog
- **Contact** : Formulaire de contact

---

*Ce projet est conçu pour offrir une expérience professionnelle, moderne et accessible dans le domaine des solutions techniques par satellite.*
