# Build the React app with Node, then serve the static files with Caddy
FROM node:22.21.0-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG VITE_API_URL
RUN npm run build

FROM caddy:2-alpine
COPY --from=build /app/dist /usr/share/caddy
CMD ["sh", "-c", "caddy file-server --root /usr/share/caddy --listen :${PORT:-80}"]
