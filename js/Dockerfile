FROM node:16.14.0-alpine
ENV NODE_ENV=production
WORKDIR /usr/src/app
COPY ["package.json", "package-lock.json*", "npm-shrinkwrap.json*",  "yarn.lock", "./"]

RUN apk add --no-cache git python3 py3-pip make g++ nginx wget tar
RUN wget http://download.redis.io/redis-stable.tar.gz && tar xvzf redis-stable.tar.gz && cd redis-stable && make && make install && cd ..

RUN npm i -g lessc less-watch-compiler ts-node yarn preact next nodemon sirv cross-env react-scripts --force
run yarn add  lessc preact next nodemon sirv cross-env react-scripts -W
COPY . .
RUN  PORT=8080 yarn install && yarn build && mv node_modules ../
EXPOSE 8080
EXPOSE 6379

RUN chown -R node /usr/src/app
USER node
RUN nohup redis-server /etc/redis.conf &

CMD ["yarn", "start"]
