FROM node:22-slim AS builder
WORKDIR /app

RUN npm i -g pnpm
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
RUN pnpm i

COPY tsconfig.app.json tsconfig.node.json tsconfig.json ./
COPY vite.config.ts ./
COPY src ./src
COPY index.html ./
RUN pnpm build

FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]