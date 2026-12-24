#!/bin/bash
# Respaldo del sitio desplegado en atlas (ejecutar como root, p.ej. por cron).
#   ./respaldo.sh                usa DEST=/opt/web-ciberseguridad y guarda en $DEST/respaldos
set -uo pipefail
DEST=/opt/web-ciberseguridad
GUARDAR_EN="$DEST/respaldos"
DIAS_A_GUARDAR=14

[ -d "$DEST/sitio" ] || { echo "[ERROR] no existe $DEST/sitio: ¿está instalado el kit?"; exit 1; }

mkdir -p "$GUARDAR_EN"
FICHERO="$GUARDAR_EN/web-ciberseguridad_$(date +%Y%m%d-%H%M).tar.gz"
tar -czf "$FICHERO" -C "$DEST" --exclude=respaldos sitio nginx.conf compose.yml .env
echo "[OK] respaldo creado: $FICHERO ($(du -h "$FICHERO" | cut -f1))"

find "$GUARDAR_EN" -name 'web-ciberseguridad_*.tar.gz' -mtime "+$DIAS_A_GUARDAR" -delete
echo "[OK] respaldos con mas de $DIAS_A_GUARDAR dias eliminados"
