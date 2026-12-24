# Railway: sunumu Caddy ile statik site olarak yayınlar (ayarlar: Caddyfile).
# Railway PORT değişkenini kendisi verir.
FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
# ayar dosyası hatalıysa derleme burada durur, yayındaki sürüm çalışmaya devam eder
RUN caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
COPY . /srv
CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]
