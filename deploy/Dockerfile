# syntax=docker/dockerfile:1
# Multi-stage build for an Astro static site, served by nginx.
# Dokploy: set "Build Type: Dockerfile" and point it at this file.

# ---- Build stage ------------------------------------------------------------
FROM node:22-alpine AS build
WORKDIR /app

# Install deps (uses lockfile for reproducible builds)
COPY package.json package-lock.json* ./
RUN npm ci

# Build the static site -> /app/dist
COPY . .
RUN npm run build

# ---- Runtime stage ----------------------------------------------------------
FROM nginx:1.27-alpine AS runtime

# SPA/static-friendly config (gzip, cache headers, 404 fallback)
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost/ >/dev/null || exit 1
CMD ["nginx", "-g", "daemon off;"]
