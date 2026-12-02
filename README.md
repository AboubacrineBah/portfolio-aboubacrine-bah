# Portfolio d’Aboubacrine BAH

Portfolio personnel d’Aboubacrine BAH, développeur web full-stack à Bamako, au Mali. Le site présente son profil, ses services et des projets de démonstration.

## Technologies

- React et JavaScript
- Vite
- Bootstrap 5 et Bootstrap Icons
- Node.js et npm
- Playwright pour les tests d’interface

## Prérequis

- Node.js 22
- npm
- Chromium pour exécuter les tests d’interface (installé automatiquement dans le Dev Container)

## Développement avec VS Code Dev Containers

Installez et démarrez Docker Desktop, puis ouvrez le dépôt dans VS Code. Utilisez la palette de commandes (`Ctrl+Shift+P`) et choisissez **Dev Containers: Reopen in Container**. À la première création, le conteneur installe les dépendances npm et Chromium avec ses bibliothèques système, puis transfère automatiquement le port Vite `5173`.

Une fois le conteneur prêt, démarrez le site avec `npm run dev`. VS Code proposera d’ouvrir le site dans le navigateur.

## Installation et démarrage

Depuis la racine du projet, installez les dépendances et démarrez le serveur de développement :

```bash
npm ci
npm run dev
```

Vite affiche l’adresse locale du site dans le terminal.

## Vérifications

```bash
npm run lint 
npm test
npx playwright install chromium
npm run test:ui
npm audit --audit-level=high
npm run build
```

- `npm run lint` vérifie le code JavaScript et JSX avec ESLint.
- `npm test` exécute les tests unitaires avec le test runner Node.js.
- `npm run test:ui` lance les tests de l’interface dans Chromium.
- `npm audit --audit-level=high` recherche les vulnérabilités de dépendances de gravité élevée ou critique.
- `npm run build` génère le site prêt à être publié dans `dist/`.

Pour prévisualiser la version compilée :

```bash
npm run preview
```

## Optimisation des images

Les originaux restent dans `public/images` et leurs variantes WebP sont servies par l’application. Toute nouvelle image PNG ou JPEG référencée dans les données du portfolio doit avoir sa variante `.webp` au même emplacement ; les tests vérifient leur présence. Le build retire les originaux de `dist` lorsqu’une variante WebP existe.

## Déploiement

Netlify est l’unique plateforme de publication. Connectez le dépôt GitHub au site Netlify et configurez la branche de production sur `main`. Le fichier `netlify.toml` définit la commande `npm run build`, le dossier `dist` et le repli des routes vers l’application.

Le workflow `.github/workflows/ci.yml` vérifie le lint, les tests, les dépendances, le build et l’interface, sans publier le site. Netlify déclenche les déploiements à partir de son intégration Git.

Le formulaire utilise Netlify Forms. Après le premier déploiement, vérifiez dans le tableau de bord Netlify qu’il est détecté et que les soumissions sont reçues.

## Structure du projet

```text
src/
  components/   Composants et sections de l’interface
  data/         Contenus du portfolio au format JSON
  hooks/        Hooks React
  pages/        Pages, dont les études de cas
  utils/        Fonctions utilitaires
public/         Images et ressources statiques
tests/          Tests unitaires
e2e/            Tests d’interface Playwright
```

## Licence

Le projet est soumis à la licence personnalisée décrite dans [LICENSE](./LICENSE). Les projets fictifs sont identifiés comme tels. Les dépendances et contenus de tiers restent soumis à leurs propres licences.
