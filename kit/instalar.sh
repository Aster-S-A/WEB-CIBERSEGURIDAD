#!/bin/bash
# Instala o actualiza la web «¿Qué hace Ciberseguridad?» en atlas (como root).
#   ./instalar.sh                 instala/actualiza con los datos de .env
#   ./instalar.sh --solo-verificar
set -uo pipefail
KIT="$(cd "$(dirname "$0")" && pwd)"; DEST=/opt/web-ciberseguridad
FAILS=0; ok(){ echo "  [OK]    $*"; }; bad(){ echo "  [FALLO] $*"; FAILS=$((FAILS+1)); }; die(){ echo "  [ERROR] $*"; exit 1; }
[ "$(id -u)" = 0 ] || die "ejecutar como root (su -)"
set -a; . "$KIT/.env"; set +a
[ -n "${PUERTO:-}" ] || die ".env sin PUERTO"

if [ "${1:-}" != "--solo-verificar" ]; then
    [ -n "${CORREO:-}" ] && [ -n "${TELEFONO:-}" ] || die "rellena CORREO y TELEFONO en $KIT/.env"
    docker image inspect nginx:1.30-alpine >/dev/null 2>&1 || die "falta la imagen nginx:1.30-alpine (la carga el kit de Vaultwarden)"
    echo "== 1. Puerto"
    if ! docker inspect web-ciber >/dev/null 2>&1; then
        ss -Hltn "sport = :$PUERTO" | grep -q . && die "el puerto $PUERTO ya esta en uso: $(ss -Hltnp "sport = :$PUERTO" | head -1)"
    fi
    ok "puerto $PUERTO"
    echo "== 2. Ficheros en $DEST"
    mkdir -p "$DEST/sitio.nuevo"; chmod 755 "$DEST"
    cp "$KIT/sitio/estilo.css" "$KIT/sitio/buscar.js" "$KIT/sitio/logo-aster.png" "$DEST/sitio.nuevo/"
    cp -r "$KIT/sitio/fuentes" "$KIT/sitio/img" "$KIT/sitio/video" "$DEST/sitio.nuevo/"
    C="$CORREO" T="$TELEFONO" F="$(date +%d/%m/%Y)" awk '{ gsub("@@CORREO@@", ENVIRON["C"]); gsub("@@TELEFONO@@", ENVIRON["T"]); gsub("@@FECHA@@", ENVIRON["F"]); print }' \
        "$KIT/sitio/index.html" > "$DEST/sitio.nuevo/index.html"
    grep -q '@@' "$DEST/sitio.nuevo/index.html" && die "quedan marcas @@ sin rellenar en index.html"
    chmod 755 "$DEST/sitio.nuevo/fuentes" "$DEST/sitio.nuevo/img" "$DEST/sitio.nuevo/video"; chmod 644 "$DEST/sitio.nuevo/"*.* "$DEST/sitio.nuevo/fuentes/"* "$DEST/sitio.nuevo/img/"* "$DEST/sitio.nuevo/video/"*
    rm -rf "$DEST/sitio.anterior"; [ -d "$DEST/sitio" ] && mv "$DEST/sitio" "$DEST/sitio.anterior"
    mv "$DEST/sitio.nuevo" "$DEST/sitio"
    install -m 644 "$KIT/nginx.conf" "$DEST/nginx.conf"
    install -m 644 "$KIT/compose.yml" "$DEST/compose.yml"
    install -m 600 "$KIT/.env" "$DEST/.env"
    ok "sitio, nginx.conf, compose.yml"
    echo "== 3. Contenedor"
    # recrear: los montajes de directorio cambian de inodo al sustituir sitio/
    (cd "$DEST" && docker compose up -d --force-recreate) || die "docker compose up fallo"
    for i in $(seq 1 20); do [ "$(docker inspect -f '{{.State.Status}}' web-ciber 2>/dev/null)" = running ] && break; sleep 2; done
fi

echo "== Verificacion"
[ "$(docker inspect -f '{{.State.Status}}' web-ciber 2>/dev/null)" = running ] && ok "web-ciber en marcha" || bad "web-ciber no esta en marcha"
U="http://127.0.0.1:$PUERTO"
c=$(curl -s -o /dev/null -w '%{http_code}' "$U/"); [ "$c" = 200 ] && ok "pagina responde (200)" || bad "$U/: $c"
curl -s "$U/" | grep -q 'Qué hace Ciberseguridad' && ok "contenido correcto" || bad "el contenido no es el esperado"
curl -s "$U/" | grep -q '@@' && bad "quedan marcas @@ en la pagina" || ok "sin marcas por rellenar"
for f in estilo.css buscar.js logo-aster.png fuentes/ubuntu-400.woff2 img/portada.webp video/que-es-la-ciberseguridad.mp4; do c=$(curl -s -o /dev/null -w '%{http_code}' "$U/$f"); [ "$c" = 200 ] && ok "$f (200)" || bad "$f: $c"; done
curl -sI "$U/" | grep -qi '^content-security-policy:' && ok "cabeceras de seguridad" || bad "falta Content-Security-Policy"
c=$(curl -s -o /dev/null -w '%{http_code}' -X POST "$U/"); [ "$c" = 403 ] && ok "solo lectura (POST 403)" || bad "POST: $c"
c=$(curl -s -o /dev/null -w '%{http_code}' "$U/.env"); [ "$c" = 404 ] && ok "no expone ficheros del kit" || bad "/.env: $c"
echo
IP=$(ip -4 -o addr show scope global | awk '{print $4}' | cut -d/ -f1 | grep '^172\.' | head -1)
[ "$FAILS" = 0 ] && echo "TODO OK  ->  http://${IP:-IP-de-atlas}:$PUERTO/" || echo "$FAILS comprobaciones fallidas"
exit "$FAILS"
