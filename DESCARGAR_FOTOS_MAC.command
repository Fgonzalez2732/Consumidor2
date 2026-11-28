#!/bin/bash
# Descarga las fotos de Unsplash a assets/img/fotos (Mac / Linux)
cd "$(dirname "$0")"
mkdir -p assets/img/fotos
curl -L -s -o "assets/img/fotos/hero.jpg" "https://images.unsplash.com/photo-1744060204728-f68e434a3edf?auto=format&fit=crop&w=1800&q=78" && echo "  OK hero.jpg"
curl -L -s -o "assets/img/fotos/entrenamiento.jpg" "https://images.unsplash.com/photo-1639660299469-9e9279364c97?auto=format&fit=crop&w=1800&q=78" && echo "  OK entrenamiento.jpg"
curl -L -s -o "assets/img/fotos/retos.jpg" "https://images.unsplash.com/photo-1740226174906-7ada0fda7d96?auto=format&fit=crop&w=1800&q=78" && echo "  OK retos.jpg"
curl -L -s -o "assets/img/fotos/comunidad.jpg" "https://images.unsplash.com/photo-1762169794874-aedbe2be0771?auto=format&fit=crop&w=1800&q=78" && echo "  OK comunidad.jpg"
curl -L -s -o "assets/img/fotos/recompensas.jpg" "https://images.unsplash.com/photo-1740226174487-90feffd82dda?auto=format&fit=crop&w=1800&q=78" && echo "  OK recompensas.jpg"
curl -L -s -o "assets/img/fotos/app.jpg" "https://images.unsplash.com/photo-1532384748853-8f54a8f476e2?auto=format&fit=crop&w=1800&q=78" && echo "  OK app.jpg"
curl -L -s -o "assets/img/fotos/banner.jpg" "https://images.unsplash.com/photo-1590333748338-d629e4564ad9?auto=format&fit=crop&w=1800&q=78" && echo "  OK banner.jpg"
curl -L -s -o "assets/img/fotos/mateo.jpg" "https://images.unsplash.com/photo-1654130491481-dc83a0a05e4e?auto=format&fit=crop&w=1800&q=78" && echo "  OK mateo.jpg"
mkdir -p assets/img/nike
curl -L -s -o "assets/img/nike/af1.jpg" "https://images.unsplash.com/photo-1580906853149-f82f7601d205?auto=format&fit=crop&w=1200&q=80" && echo "  OK nike/af1.jpg"
curl -L -s -o "assets/img/nike/pegasus41.jpg" "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1200&q=80" && echo "  OK nike/pegasus41.jpg"
curl -L -s -o "assets/img/nike/aj1.jpg" "https://images.unsplash.com/photo-1559478293-ed32557862a5?auto=format&fit=crop&w=1200&q=80" && echo "  OK nike/aj1.jpg"
curl -L -s -o "assets/img/nike/am97.jpg" "https://images.unsplash.com/photo-1579446650032-86effeeb3389?auto=format&fit=crop&w=1200&q=80" && echo "  OK nike/am97.jpg"
curl -L -s -o "assets/img/nike/huarache.jpg" "https://images.unsplash.com/photo-1465877783223-4eba513e27c6?auto=format&fit=crop&w=1200&q=80" && echo "  OK nike/huarache.jpg"
echo "Listo. Ya puedes abrir index.html o subir la carpeta a GitHub."
