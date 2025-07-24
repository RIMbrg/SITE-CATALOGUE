# Dockerfile pour ahsat-backend
FROM node:20-alpine
WORKDIR /app

# dépendances
COPY package*.json ./
RUN npm ci          # <-- plus de --omit=dev

# source
COPY . .

EXPOSE 3001
CMD ["node", "server.js"] 