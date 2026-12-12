# Use the same Node.js release declared in package.json.
FROM node:20.18.0-bookworm-slim

WORKDIR /app

# Install locked dependencies first for better Docker layer caching.
COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Copy the application source.
COPY --chown=node:node . .

ENV NODE_ENV=production
ENV PORT=8080

EXPOSE 8080

# Run as the non-root node user included in the official Node image.
USER node

CMD ["node", "app.js"]
