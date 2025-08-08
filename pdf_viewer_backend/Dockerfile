FROM node:20

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# Для NestJS CLI
RUN npm install @nestjs/cli -g

EXPOSE 3000

CMD ["npm", "run", "start:dev"]
