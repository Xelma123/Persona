# Railway: sunumu Caddy ile statik site olarak yayınlar.
# Railway PORT değişkenini kendisi verir.
FROM caddy:2-alpine
COPY . /srv
CMD ["sh", "-c", "caddy file-server --root /srv --listen :${PORT:-8080}"]
