# syntax=docker/dockerfile:1

# ---------- Etapa 1: build ----------
# Vite 8 exige Node ^20.19 || >=22.12; 24-alpine es LTS y coincide con el entorno local.
FROM node:24-alpine AS build
WORKDIR /app

# Las dependencias se copian primero para aprovechar la caché de capas:
# mientras package*.json no cambie, npm ci no se vuelve a ejecutar.
COPY package.json package-lock.json* ./
RUN npm ci || npm install

COPY . .
RUN npm run build

# ---------- Etapa 2: servir ----------
FROM nginx:1.27-alpine AS runtime

RUN rm -rf /usr/share/nginx/html/*
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]
