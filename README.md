# AHSAT

## Présentation du projet
AHSAT est une application web moderne dédiée aux solutions techniques professionnelles par satellite : sécurité, domotique, éclairage et connectivité. Le site propose un catalogue de produits, des actualités, des informations sur l'entreprise et un formulaire de contact, le tout avec une interface moderne, responsive et un espace d'administration professionnel.

---

## Fonctionnalités détaillées

### Partie Vitrine (Public)

#### Pages principales
- **Accueil**
  - Hero animé avec logo et slogan
  - Présentation des domaines d'expertise (sécurité, domotique, éclairage, réseau)
  - Produits phares dynamiques
  - Dernières actualités
  - Statistiques (clients, années d'expérience...)
- **Produits**
  - Catalogue filtrable par catégorie
  - Recherche instantanée
  - Fiches produits détaillées (description, specs, documentation, image, marque)
  - Design en grille responsive
- **Actualités**
  - Liste d'articles avec image, titre, extrait, date, auteur, catégorie, tags
  - Recherche et filtre par catégorie
  - Page de détail pour chaque actualité
- **À propos**
  - Présentation de l'entreprise, mission, vision, équipe, partenaires
  - Sections animées et illustrées
- **Contact**
  - Coordonnées (adresse, téléphone, email)
  - Formulaire de contact moderne (nom, email, téléphone, sujet, message)
  - Validation et feedback utilisateur

#### Composants & UX
- **Header** : navigation principale, logo animé, menu mobile
- **Footer** : liens rapides, contact, réseaux sociaux, design animé
- **Animations** : transitions, effets de survol, backgrounds dynamiques
- **Accessibilité** : navigation clavier, contraste, responsive

---

### Partie Administration (Admin)

#### Accès sécurisé
- Page de connexion admin (identifiant/mot de passe)
- Redirection automatique si déjà connecté

#### Dashboard
- Statistiques globales (produits, actualités, catégories)
- Filtres et recherche avancée
- Aperçu rapide des derniers produits et actualités
- Design sombre, cartes modernes, responsive

#### Gestion des Produits
- Tableau professionnel (zebra, sticky, hover, actions)
- Ajout, édition, suppression de produits (CRUD)
- Modale d'ajout/édition avec validation (React Hook Form + Zod)
- Feedback utilisateur (toasts)

#### Gestion des Actualités
- Tableau professionnel (zebra, sticky, hover, actions)
- Ajout, édition, suppression d'actualités (CRUD)
- Modale d'ajout/édition avec validation (React Hook Form + Zod)
- Recherche et filtre par catégorie
- Feedback utilisateur (toasts)

#### Navigation & UI admin
- **Sidebar** : navigation claire, icônes, section active, responsive
- **Header admin** : titre, actions rapides
- **Modales** : fond semi-transparent, ombre, boutons visibles
- **Boutons** : principaux (bleu/cyan), secondaires (contour), effets de survol
- **Notifications** : toasts en haut à droite

#### Sécurité & bonnes pratiques
- Authentification simple (stockage local, utils/auth)
- Redirection si non connecté
- Code TypeScript strict, validation des entrées

---

## Technologies utilisées
- **Frontend** : React 18, TypeScript
- **Styling** : TailwindCSS, CSS personnalisé, animations
- **Routage** : React Router
- **Formulaires** : React Hook Form, Zod (validation)
- **Icônes** : Lucide React
- **Build** : Vite
- **Linting** : ESLint
- **PostCSS** : pour TailwindCSS

---

## Structure du projet
```
AHSAT/
├── src/
│   ├── App.tsx                # Point d'entrée principal, gestion du routage
│   ├── components/            # Composants réutilisables (Header, Footer, Sidebar...)
│   ├── data/                  # Données statiques (produits)
│   ├── pages/                 # Pages principales (publiques & admin)
│   ├── store/                 # State management (admin)
│   ├── types/                 # Types TypeScript
│   ├── utils/                 # Utilitaires (auth, etc.)
│   └── index.css, main.tsx    # Styles globaux, bootstrap React
├── public/                    # Fichiers statiques
├── package.json               # Dépendances et scripts
├── tailwind.config.js         # Config Tailwind
├── vite.config.ts             # Config Vite
└── README.md                  # Ce fichier
```

---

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

### Scripts disponibles
- `npm run dev` : Lancer le serveur de développement
- `npm run build` : Générer le build de production
- `npm run preview` : Prévisualiser le build
- `npm run lint` : Linter le code avec ESLint

---

## Types principaux (TypeScript)
- `Product` : id, nom, catégorie, description, prix, image, specs, documentation, featured

---

## Accessibilité & bonnes pratiques
- Navigation clavier, focus visible
- Contrastes élevés
- Structure HTML sémantique
- Responsive design

---

## À propos
Ce projet vise à offrir une expérience professionnelle, moderne et accessible dans le domaine des solutions techniques par satellite, avec une interface d'administration complète et intuitive pour la gestion des contenus.

---
*Réalisé avec React, TypeScript, TailwindCSS, Vite et passion.*
