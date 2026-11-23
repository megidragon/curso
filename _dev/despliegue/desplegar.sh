#!/usr/bin/env bash
# Despliega el último commit en cursos.morkuler.cloud por SSH.
# Uso:  bash _dev/despliegue/desplegar.sh      (o DEPLOY_HOST=root@otra-ip bash …)
# La primera vez, después de desplegar:  ssh root@2.25.0.205 'bash -s' < _dev/despliegue/servidor.sh
set -euo pipefail

HOST="${DEPLOY_HOST:-root@2.25.0.205}"
APP_DIR=/opt/curso-fisica

cd "$(dirname "$0")/../.."
if ! git diff --quiet HEAD; then
  echo "Aviso: hay cambios sin commitear; solo se despliega el último commit ($(git rev-parse --short HEAD))."
fi

echo "Subiendo $(git rev-parse --short HEAD) a $HOST..."
# La carpeta datos/ del servidor (base de datos) no se toca: no está en git.
ssh "$HOST" "mkdir -p $APP_DIR && find $APP_DIR -mindepth 1 -maxdepth 1 ! -name datos ! -name .env -exec rm -rf {} +"
git archive --format=tar HEAD public servidor package.json | ssh "$HOST" "tar -x -C $APP_DIR"

ssh "$HOST" bash -s <<EOF
set -euo pipefail
chown -R fisica:fisica $APP_DIR
if systemctl list-unit-files curso-fisica.service >/dev/null 2>&1; then
  systemctl restart curso-fisica
  sleep 2
  systemctl is-active curso-fisica
fi
EOF
echo "Desplegado."
