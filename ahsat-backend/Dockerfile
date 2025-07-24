# Dockerfile pour ahsat-backend
FROM node:20-alpine
WORKDIR /app

# dépendances
COPY package*.json ./
RUN npm ci --omit=dev               # install prod only

# source
COPY . .

EXPOSE 3001
CMD ["node", "server.js"] 