#!/bin/bash
# Build para Netlify (invocado por netlify.toml). Netlify define $URL con la
# direccion publica final del sitio (https://<nombre>.netlify.app o el dominio
# propio si se configura uno), asi que el <link rel="canonical"> y Open Graph
# quedan bien sin tocar nada a mano.
set -euo pipefail
cd "$(dirname "$0")/../app"
npm ci
npm run build --silent
rm -rf ../kit/sitio && mkdir -p ../kit/sitio
cp -r dist/. ../kit/sitio/

cd ..
# Vista publica (netlify.app es accesible por cualquiera con el enlace): sin
# datos de contacto reales, igual que probar-local.sh y la vista previa de GitHub Pages.
C="" T="" U="${URL:-}" F="$(date +%d/%m/%Y)" awk '
  { gsub("@@CORREO@@", ENVIRON["C"]); gsub("@@TELEFONO@@", ENVIRON["T"]); gsub("@@URL@@", ENVIRON["U"]); gsub("@@FECHA@@", ENVIRON["F"]); print }
' kit/sitio/index.html > kit/sitio/index.html.nuevo
mv kit/sitio/index.html.nuevo kit/sitio/index.html
echo "construido -> kit/sitio ($(du -sh kit/sitio | cut -f1))"
