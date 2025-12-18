FROM node:12.12.0 AS builder
WORKDIR /app
COPY . .

RUN npm install
RUN npm run build-int

FROM nginx:alpine
COPY nginx/default.conf /etc/nginx/conf.d/
COPY --from=builder /app/dist/assets /usr/share/nginx/html/assets
COPY --from=builder /app/dist/* /usr/share/nginx/html/
