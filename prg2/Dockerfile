FROM node:20-alpine as BUILDER

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build


#stage 2
FROM node:20-alpine as RUNTIME

WORKDIR /app

COPY --from=BUILDER /app/package-lock.json /app
COPY --from=BUILDER /app/package.json /app
COPY --from=BUILDER /app/dist /app/dist
COPY --from=BUILDER /app/node_modules /app/node_modules

EXPOSE 3000

CMD ["node","dist/index.js"]