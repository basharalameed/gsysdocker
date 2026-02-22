# Build stage
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy server files
COPY . .

# Expose the API port
EXPOSE 5000

# Start the server
CMD ["node", "index.js"]
