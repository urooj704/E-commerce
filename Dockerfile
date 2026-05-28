# Use official Node.js runtime as parent image
FROM node:18-slim

# Install system dependencies needed for native module compilation (sqlite3 and bcrypt)
RUN apt-get update && apt-get install -y \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install npm dependencies
RUN npm install

# Copy the rest of the application files
COPY . .

# Create a writable directory for SQLite database
RUN mkdir -p /data && chown -R node:node /app /data

# Switch to the non-root user (required by Hugging Face Spaces)
USER node

# Hugging Face Spaces requires port 7860
EXPOSE 7860

# Set environment variables
ENV PORT=7860
ENV NODE_ENV=production
# Store SQLite database in /data for persistence
ENV DB_PATH=/data/maison.db

# Start command
CMD ["node", "server.js"]
