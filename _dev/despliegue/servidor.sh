#!/usr/bin/env bash
# Prepara el servidor para la plataforma de cursos en cursos.morkuler.cloud (el antiguo
# fisica.morkuler.cloud redirige allí). Se puede repetir sin problemas.
# Convive con albion-gambling sin tocar nada suyo: usuario, carpeta, puerto, servicio,
# sitio de nginx y certificado propios. Solo reutiliza nginx, certbot y la carpeta del
# desafío de Let's Encrypt (/var/www/acme), que el bloque :80 por defecto de Albion ya sirve.
# Uso desde tu ordenador:  ssh root@2.25.0.205 'bash -s' < _dev/despliegue/servidor.sh
set -euo pipefail

DOMINIO=${DOMINIO:-cursos.morkuler.cloud}
ANTIGUO=fisica.morkuler.cloud   # dominio anterior: solo redirige a $DOMINIO
APP_DIR=/opt/curso-fisica
APP_USER=fisica
PUERTO=3100
WEBROOT=/var/www/acme
NGINX_CONF=/etc/nginx/sites-available/curso-fisica

# 1) Usuario y carpetas
id -u "$APP_USER" >/dev/null 2>&1 || useradd --system --home "$APP_DIR" --shell /usr/sbin/nologin "$APP_USER"
mkdir -p "$APP_DIR/datos" "$WEBROOT"
chown -R "$APP_USER:$APP_USER" "$APP_DIR"
chmod 750 "$APP_DIR/datos"

# 2) Servicio systemd
cat > /etc/systemd/system/curso-fisica.service <<EOF
[Unit]
Description=Plataforma de cursos (cursos.morkuler.cloud)
After=network-online.target
Wants=network-online.target

[Service]
User=$APP_USER
WorkingDirectory=$APP_DIR
Environment=NODE_ENV=production
Environment=PORT=$PUERTO
Environment=HOST=127.0.0.1
Environment=CURSO_BD=$APP_DIR/datos/curso.db
ExecStart=/usr/bin/node --env-file-if-exists=.env servidor/index.mjs
Restart=always
RestartSec=3
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
ReadWritePaths=$APP_DIR/datos
PrivateTmp=true

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable curso-fisica >/dev/null
if [ -f "$APP_DIR/servidor/index.mjs" ]; then systemctl restart curso-fisica; fi

# 3) Certificado propio (desafío por la carpeta común; no toca los de Albion)
if [ ! -f "/etc/letsencrypt/live/$DOMINIO/fullchain.pem" ]; then
  certbot certonly --non-interactive --agree-tos --register-unsafely-without-email \
    --webroot -w "$WEBROOT" -d "$DOMINIO" --cert-name "$DOMINIO"
fi
HAY_ANTIGUO=0
[ -f "/etc/letsencrypt/live/$ANTIGUO/fullchain.pem" ] && HAY_ANTIGUO=1

# 4) Sitio de nginx propio (solo para este nombre; los bloques por defecto siguen siendo de Albion)
cat > "$NGINX_CONF" <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name $DOMINIO;
    location /.well-known/acme-challenge/ { root $WEBROOT; }
    location / { return 301 https://$DOMINIO\$request_uri; }
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    http2 on;
    server_name $DOMINIO;
    ssl_certificate /etc/letsencrypt/live/$DOMINIO/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/$DOMINIO/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    add_header Strict-Transport-Security "max-age=31536000" always;
    client_max_body_size 1m;
    gzip on;
    gzip_types text/css application/javascript text/javascript application/json image/svg+xml;

    location / {
        proxy_pass http://127.0.0.1:$PUERTO;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$remote_addr;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
EOF
if [ "$HAY_ANTIGUO" = 1 ]; then
cat >> "$NGINX_CONF" <<EOF

# Dominio anterior: redirige al nuevo conservando la ruta
server {
    listen 80;
    listen [::]:80;
    server_name $ANTIGUO;
    location /.well-known/acme-challenge/ { root $WEBROOT; }
    location / { return 301 https://$DOMINIO\$request_uri; }
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    http2 on;
    server_name $ANTIGUO;
    ssl_certificate /etc/letsencrypt/live/$ANTIGUO/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/$ANTIGUO/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    location / { return 301 https://$DOMINIO\$request_uri; }
}
EOF
fi
ln -sf "$NGINX_CONF" /etc/nginx/sites-enabled/curso-fisica
nginx -t -q && systemctl reload nginx
echo "Listo: https://$DOMINIO (servicio curso-fisica, puerto $PUERTO)"
