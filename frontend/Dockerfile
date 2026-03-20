FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install

COPY tsconfig.json next.config.mjs tailwind.config.mjs postcss.config.mjs ./
COPY app ./app

RUN npm run build

ENV NODE_ENV=production
EXPOSE 3000

CMD ["npm", "start"]

