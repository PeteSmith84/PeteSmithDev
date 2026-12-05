FROM node:26-alpine AS build
WORKDIR /repo
# pnpm switches itself to the version in package.json's packageManager
RUN npm install -g pnpm
COPY . .
RUN pnpm install --frozen-lockfile && pnpm build

FROM nginxinc/nginx-unprivileged:alpine
# relative redirects: behind the tunnel, absolute ones would point at :8080
COPY <<EOF2 /etc/nginx/conf.d/redirects.conf
absolute_redirect off;
EOF2
COPY --from=build /repo/apps/portfolio/dist /usr/share/nginx/html
