# Instructions Globales du Projet (AGENTS.md)

Ce document définit le contexte technique, les conventions de code et les règles de fonctionnement pour les agents IA intervenant sur ce dépôt.

## 1. Vue d'ensemble du Projet

- **Objectif** : Application web de portfolio personnel moderne, fluide, responsive et performante.
- **Stack Technique** :
  - **Build Tool** : Vite
  - **Frontend** : React.js (Composants fonctionnels, Hooks)
  - **Styling** : Bootstrap CSS (approche _mobile-first_)
  - **Animations** : CSS (transitions/animations natives)
  - **Données** : Fichiers JSON locaux (`/src/data`)
  - **Versionnement & Hébergement** : Git / GitHub + Netlify (CI/CD continu & Netlify Forms)

## 2. Skills Disponibles

- **`portfolio-react-vite`** (`.opencode/skills/portfolio-react-vite/SKILL.md`) : À charger et appliquer systématiquement pour toute tâche de conception, création de composants React, gestion des données JSON, configuration Netlify ou création de formulaire de contact.

## 3. Architecture des Dossiers

Respecter strictement la structure suivante dans `/src` :

```text
├── public/                 # Fichiers statiques publics (favicons, robots.txt)
├── src/
│   ├── assets/             # Images, icônes, polices optimisées par Vite
│   ├── components/         # Composants React réutilisables (Navbar, Hero, ProjectCard, ContactForm...)
│   ├── data/               # Données statiques locales (ex: projects.json)
│   ├── hooks/              # Hooks React personnalisés (ex: useProjects.js)
│   ├── styles/             # Feuilles de style globales et surcharges Bootstrap
│   ├── App.jsx             # Composant racine et assemblage des sections
│   └── main.jsx            # Point d'entrée React
├── index.html              # Template HTML racine (contient le squelette caché Netlify Forms)
├── netlify.toml            # Configuration de build et redirections SPA pour Netlify
└── package.json
```

## 4. Règles & Conventions de Code

1. **Composants & État** : Utiliser uniquement des composants fonctionnels React. Prévoir des états de chargement (`loading`) et de gestion d'erreur (`error` / `fallback`) lors de la lecture des données JSON.
2. **Accessibilité & Sémantique** : Utiliser les balises HTML5 sémantiques (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) et des attributs `alt` descriptifs sur toutes les images.
3. **Netlify & SPA** :
   - Toute route doit être redirigée vers `/index.html` (`status = 200`) dans `netlify.toml`.
   - Le formulaire de contact doit impérativement être synchronisé entre le formulaire caché `netlify` dans `index.html` et l'envoi `POST` (`application/x-www-form-urlencoded`) dans le composant React.
4. **Git & Commits** : Suivre la convention _Conventional Commits_ (`feat:`, `fix:`, `style:`, `refactor:`, `chore:`, `docs:`). Ne jamais commiter `.env`, `node_modules` ou `dist`.

## 5. Commandes Utiles

- `npm run dev` : Lancer le serveur de développement local Vite.
- `npm run build` : Générer le bundle de production dans `/dist`.
- `npm run preview` : Prévisualiser localement le build de production.

## 6. Format de Réponse Attendu de l'Agent

Lors de la création ou modification de code :

1. Valider brièvement l'objectif de l'étape.
2. Fournir le code complet avec le chemin exact du fichier.
3. Lister les commandes `npm` ou `git` nécessaires le cas échéant.
4. Terminer par une question précise pour valider l'étape avant de passer à la suivante.
