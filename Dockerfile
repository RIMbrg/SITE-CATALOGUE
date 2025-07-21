#################### 1️⃣ BUILD ####################
FROM node:20-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build            # ➜ /app/dist

#################### 2️⃣ RUNTIME ##################
FROM node:20-alpine
WORKDIR /app

RUN npm install -g serve
COPY --from=build /app/dist ./dist
EXPOSE 8090
CMD ["serve", "-s", "dist", "-l", "8090"]
