FROM node:24.13.0-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

# Generate Prisma Client using a dummy DATABASE_URL during image build
RUN DATABASE_URL="mongodb://localhost:27017/vibecode" npx prisma generate

EXPOSE 3000

CMD [ "npm", "run" , "dev"]