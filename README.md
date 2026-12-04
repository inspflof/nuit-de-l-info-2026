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

## Déployer avec Docker et Nginx

Avec Docker et le plugin Compose, construis et démarre les deux services.

```bash
docker compose up --build -d
```

Ouvre `http://localhost:8080`. La variable `BABEL_PORT` permet de choisir un autre port sur la machine hôte.

```bash
docker compose logs -f
docker compose down
```

Nginx sert les fichiers statiques et transmet les routes et les appels serveur à TanStack Start. Seul le port de Nginx est publié. Pour une mise en ligne en HTTPS, place ce service derrière un frontal TLS ou configure un certificat dans Nginx.

### Déployer dans Dokploy

1. Crée un service **Docker Compose** depuis le dépôt et sélectionne `compose.yaml` à sa racine.
2. Dans **Domains**, associe ton domaine au service `nginx` avec le port interne `8080`. Active HTTPS si le domaine est configuré pour cela.
3. Déploie le service et vérifie que les conteneurs `app` et `nginx` sont tous deux démarrés.

Les deux services partagent le réseau Compose `backend`. Nginx y contacte TanStack Start à l’adresse `babel-app:3000`. Dokploy peut ajouter son réseau Traefik à Nginx pour le domaine. Si le port hôte `8080` est déjà occupé, choisis un autre `BABEL_PORT` dans les variables du projet. Le port interne du domaine reste `8080`, même si tu changes le port hôte.

## Organisation du code

- `src/routes` contient les écrans et leurs adresses.
- `src/features` regroupe le plan, les rayonnages, la recherche et la lecture. Les styles propres à un composant sont à côté de son code.
- `src/styles/theme.css` contient la palette et les styles de base.
- `public/maquette` contient les illustrations du site.

Les liens sont accessibles au clavier, et les animations suivent le réglage de réduction des mouvements du navigateur.

Le projet est distribué sous [licence MIT](LICENSE).
