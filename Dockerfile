FROM node:24.19.0
WORKDIR /usr/app
COPY package.json .
RUN npm install --quiet
COPY . .