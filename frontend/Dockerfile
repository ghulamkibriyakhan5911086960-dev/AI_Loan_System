
# Step 1: Use Node.js 24 as the base environment
FROM node:24-slim

# Step 2: Set the working directory inside the container
WORKDIR /app

# Step 3: Copy dependency files first
COPY package*.json ./

# Step 4: Install project dependencies
RUN npm ci

# Step 5: Copy the React application
COPY . .

# Step 6: Vite uses port 5173
EXPOSE 5173

# Step 7: Start the Vite development server
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
