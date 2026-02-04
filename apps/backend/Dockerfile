FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
COPY tsconfig.json tsconfig.build.json nest-cli.json drizzle.config.ts ./
COPY src ./src
COPY scripts ./scripts

RUN npm install

EXPOSE 3001

CMD ["npm", "run", "start:dev"]
