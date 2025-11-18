# Use official Node.js runtime as a parent image
FROM node:18

# Set working directory inside the container
WORKDIR /app

# Copy package manifest first and install dependencies
COPY package*.json ./
RUN npm install --production

# Copy application source code
COPY . .

# Expose the port the app runs on
EXPOSE 3000

# Default command to run the app
CMD ["node", "index.js"]
