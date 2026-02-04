FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
COPY next.config.mjs tsconfig.json next-env.d.ts tailwind.config.ts postcss.config.js ./
COPY app ./app
COPY src ./src
COPY public ./public

RUN npm install

EXPOSE 3000

CMD ["npm", "run", "dev", "--", "-p", "3000"]
