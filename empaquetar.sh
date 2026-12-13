#!/bin/bash
# Genera web-ciberseguridad.tgz (kit/ completo) para copiar a atlas por scp.
set -euo pipefail
cd "$(dirname "$0")"
grep -q '^CORREO=.' kit/.env && grep -q '^TELEFONO=.' kit/.env || { echo "Rellena CORREO y TELEFONO en kit/.env antes de empaquetar"; exit 1; }
tar -czf web-ciberseguridad.tgz --transform 's,^kit,web-ciberseguridad,' kit
sha256sum web-ciberseguridad.tgz | cut -c1-16
