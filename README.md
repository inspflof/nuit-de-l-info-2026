# La Bibliothèque de Babel

[Explorer la bibliothèque en ligne](https://babel-library.flogu.freeddns.org/)

Une bibliothèque interactive créée pour la Nuit de l’Info 2026 et inspirée de la nouvelle de Jorge Luis Borges. Explorez les galeries hexagonales, choisissez un volume et feuilletez ses pages. La recherche ouvre une page qui contient le fragment demandé.

## Lancer le projet

Utilisez Node.js 22.12 ou une version plus récente, puis installez les dépendances avec npm.

```bash
npm ci
npm run dev
```

Ouvrez l’adresse affichée par Vite, généralement `http://localhost:3000`.

## Explorer depuis un terminal

Lancez le menu interactif dans votre terminal avec Bash et `curl`.

```bash
curl -fsS http://localhost:3000/terminal | bash -s -- http://localhost:3000
```

Entrez le numéro d’une option puis appuyez sur Entrée pour parcourir les galeries, ouvrir un volume et feuilleter ses pages. Tapez `s` pour chercher un fragment, `r` pour revenir en arrière, `a` pour revenir à l’accueil ou `q` pour quitter.

Un appel direct à `curl http://localhost:3000/` affiche aussi l’accueil en texte brut. Un autre client peut demander ce format avec l’en-tête `Accept: text/plain` ou le paramètre `?format=text`.

## Tests et compilation

```bash
npm test
npm test -- --coverage --coverage.reporter=lcov
npx tsc --noEmit
npm run build
```

Le rapport de couverture est écrit dans `coverage/lcov.info`. Pour prévisualiser le build, lancez `npx vite preview` après la compilation.

## Déployer avec Docker et Nginx

Avec Docker et le plugin Compose, construisez et démarrez le service.

```bash
docker compose up --build -d
```

Ouvrez `http://localhost:8080`. La variable `BABEL_PORT` permet de choisir un autre port sur la machine hôte.

```bash
docker compose logs -f
docker compose down
```

Le conteneur lance Nginx et TanStack Start. Nginx sert les fichiers statiques et transmet les autres requêtes au serveur Node qui écoute sur `127.0.0.1:3000` dans le même conteneur. Pour une mise en ligne en HTTPS, placez ce service derrière un frontal TLS ou configurez un certificat dans Nginx.

Le contrôle de santé vérifie que l’accueil répond via Nginx. Si Nginx ou Node.js s’arrête, le conteneur s’arrête aussi et la politique de redémarrage Compose relance les deux processus.

### Déployer dans Dokploy

1. Créez un service **Docker Compose** depuis le dépôt et sélectionnez `compose.yaml` à sa racine.
2. Dans **Domains**, associez votre domaine au service `nginx` avec le port interne `8080`. Activez HTTPS si le domaine est configuré pour cela.
3. Déployez le service, puis vérifiez que l’accueil et une page de livre s’ouvrent depuis votre domaine.

Si le port hôte `8080` est déjà occupé, choisissez un autre `BABEL_PORT` dans les variables du projet. Le port interne du domaine reste `8080`, même si vous changez le port hôte.

## Organisation du code

- `src/routes` contient les écrans et leurs adresses.
- `src/features` regroupe le plan, les rayonnages, la recherche et la lecture. Les styles propres à un composant sont à côté de son code.
- `src/styles/theme.css` contient la palette et les styles de base.
- `public/maquette` contient les illustrations du site.

Les liens sont accessibles au clavier, et les animations suivent le réglage de réduction des mouvements du navigateur.

Le projet est distribué sous [licence MIT](LICENSE).
