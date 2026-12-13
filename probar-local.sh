#!/bin/bash
# Sirve un BORRADOR de la web en este PC (puerto 8081) para revisarla con el equipo.
#   ./probar-local.sh          genera borrador/ desde kit/sitio y (re)arranca el contenedor
#   ./probar-local.sh --parar  lo quita
set -euo pipefail
cd "$(dirname "$0")"
P=${PUERTO:-8081}; N=web-ciber-borrador; B="$PWD/borrador"
if [ "${1:-}" = "--parar" ]; then docker rm -f "$N" >/dev/null 2>&1 && echo "parado"; exit 0; fi
rm -rf "$B"; mkdir -p "$B"
cp kit/sitio/estilo.css kit/sitio/buscar.js "$B/"
C="(correo por definir)" T="(teléfono por definir)" F="$(date +%d/%m/%Y) · BORRADOR" awk '
  { gsub("@@CORREO@@", ENVIRON["C"]); gsub("@@TELEFONO@@", ENVIRON["T"]); gsub("@@FECHA@@", ENVIRON["F"]); print }
  /^<body>$/ { print "<div class=\"aviso-borrador\">BORRADOR para debatir en el equipo: el contenido y el reparto de tareas aún no están confirmados.</div>" }
' kit/sitio/index.html > "$B/index.html"
chmod -R a+rX "$B"
docker rm -f "$N" >/dev/null 2>&1 || true
docker run -d --name "$N" --restart unless-stopped -p "0.0.0.0:$P:80" \
  --read-only --tmpfs /var/cache/nginx --tmpfs /var/run \
  --cap-drop ALL --cap-add CHOWN --cap-add SETGID --cap-add SETUID --cap-add NET_BIND_SERVICE \
  --security-opt no-new-privileges:true \
  -v "$B:/usr/share/nginx/html:ro" -v "$PWD/kit/nginx.conf:/etc/nginx/conf.d/default.conf:ro" \
  nginx:1.30-alpine >/dev/null
sleep 1
c=$(env -u HTTP_PROXY -u http_proxy curl --noproxy '*' -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:$P/")
[ "$c" = 200 ] || { echo "no responde ($c)"; exit 1; }
echo "OK -> http://localhost:$P/"
for ip in $(ip -4 -o addr show scope global | awk '{print $4}' | cut -d/ -f1 | grep -E '^(172\.(1[6-9]|2[0-9]|3[01])|10\.|192\.168\.)' | grep -vE '^(172\.70\.|10\.203\.)'); do echo "      http://$ip:$P/"; done
