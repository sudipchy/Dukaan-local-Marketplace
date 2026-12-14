# Dukaan frontend — Next.js UI (calls the backend REST API service)
FROM node:20-alpine

WORKDIR /app

# dependencies first, so Docker caches this layer
COPY package*.json ./
RUN npm ci

# build the app
COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
