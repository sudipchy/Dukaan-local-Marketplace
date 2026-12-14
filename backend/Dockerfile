# Dukaan backend — REST API service (talks to PostgreSQL, serves storage/)
FROM node:20-alpine

WORKDIR /app

# dependencies first, so Docker caches this layer
COPY package*.json ./
RUN npm ci --omit=dev

# application code
COPY . .

EXPOSE 3001
CMD ["node", "src/server.js"]
