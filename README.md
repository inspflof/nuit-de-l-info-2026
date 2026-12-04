# La Bibliothèque de Babel

Une bibliothèque interactive créée pour la Nuit de l’Info 2026 et inspirée de la nouvelle de Jorge Luis Borges. Explore les galeries hexagonales, choisis un volume et feuillette ses pages. La recherche ouvre une page qui contient le fragment demandé.

## Lancer le projet

Utilise Node.js 22.12 ou une version plus récente, puis installe les dépendances avec npm.

```bash
npm ci
npm run dev
```

Ouvre l’adresse affichée par Vite, généralement `http://localhost:3000`.

## Tests et compilation

```bash
npm test
npm test -- --coverage --coverage.reporter=lcov
npx tsc --noEmit
npm run build
```

Le rapport de couverture est écrit dans `coverage/lcov.info`. Pour prévisualiser le build, lance `npx vite preview` après la compilation.

## Organisation du code

- `src/routes` contient les écrans et leurs adresses.
- `src/features` regroupe le plan, les rayonnages, la recherche et la lecture. Les styles propres à un composant sont à côté de son code.
- `src/styles/theme.css` contient la palette et les styles de base.
- `public/maquette` contient les illustrations du site.

Les liens sont accessibles au clavier, et les animations suivent le réglage de réduction des mouvements du navigateur.

Le projet est distribué sous [licence MIT](LICENSE).
