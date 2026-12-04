FROM node:24-bookworm-slim AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts

COPY . .
RUN npm run build && npm prune --omit=dev --ignore-scripts

FROM nginx/nginx-unprivileged:stable-alpine AS nginx
USER root

# Installer Node.js dans l'image Alpine pour faire tourner srvx en local
RUN apk add --no-cache nodejs

WORKDIR /app
ENV NODE_ENV=production

COPY --from=build /app/package.json /app/package-lock.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist/server ./dist/server
COPY --from=build /app/dist/client /usr/share/nginx/html
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf

RUN chown -R 101:101 /app /usr/share/nginx/html

USER 101:101
EXPOSE 8080

CMD ["sh", "-c", "node node_modules/srvx/bin/srvx.mjs serve --prod --host 127.0.0.1 --port 3000 --entry ./dist/server/server.js & exec nginx -g 'daemon off;'"]