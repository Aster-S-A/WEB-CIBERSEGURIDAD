#!/bin/bash
# Construye la web (React, carpeta app/) y deja el resultado estatico en kit/sitio/,
# que es lo que empaqueta empaquetar.sh y publica instalar.sh. Requiere Node y npm.
set -euo pipefail
cd "$(dirname "$0")/app"
[ -d node_modules ] || npm ci
npm run build --silent
rm -rf ../kit/sitio && mkdir -p ../kit/sitio
cp -r dist/. ../kit/sitio/
echo "construido -> kit/sitio ($(du -sh ../kit/sitio | cut -f1))"
