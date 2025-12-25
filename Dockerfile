FROM mongo:latest

ENV MONGO_INITDB_ROOT_USERNAME=admin
ENV MONGO_INITDB_ROOT_PASSWORD=admin123
ENV MONGO_INITDB_DATABASE=workshop_db

RUN mkdir -p /docker-entrypoint-initdb.d

COPY ./scripts/*.js /docker-entrypoint-initdb.d/

EXPOSE 27017

# CMD ["mongod"]