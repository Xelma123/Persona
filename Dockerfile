# Railway: sunumu Caddy ile statik site olarak yayınlar (ayarlar: Caddyfile).
# Railway PORT değişkenini kendisi verir.
FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY . /srv
CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]
