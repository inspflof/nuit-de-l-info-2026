#!/bin/sh

node node_modules/srvx/bin/srvx.mjs serve --prod --host 127.0.0.1 --port 3000 --entry ./dist/server/server.js &
app_pid=$!

nginx -g 'daemon off;' &
nginx_pid=$!

stop_services() {
    kill "$app_pid" "$nginx_pid" 2>/dev/null || true
    wait "$app_pid" 2>/dev/null || true
    wait "$nginx_pid" 2>/dev/null || true
}

trap stop_services EXIT
# The Nginx base image sends SIGQUIT when Docker stops the container.
trap 'exit 0' TERM INT QUIT

while kill -0 "$app_pid" 2>/dev/null && kill -0 "$nginx_pid" 2>/dev/null; do
    sleep 1
done

printf '%s\n' 'Node.js ou Nginx s’est arrêté. Le conteneur doit redémarrer.' >&2
exit 1
