# Use official Node image
FROM node:18-alpine

WORKDIR /app

# Copy everything and install
COPY . .
RUN npm install

# Build the Next.js app
RUN npm run build

# Expose and run
EXPOSE 3000
CMD ["npm", "start"]
