FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
# Run install if package.json exists (will be created by init)
RUN if [ -f package.json ]; then npm install; fi

COPY . .

CMD ["npm", "run", "dev", "--", "--host"]
