# Starter Guide

This repository contains boilerplate code for setting up NestJS project with MySQL and Prisma.

### Prerequisites

1. MySQL docker container should be running in the backgroud with ports mapped to `3306` of local device.
   To spin up a container real quick: `docker run -dp 3306:3306 --name mysql-db-container -e MYSQL_ROOT_PASSWORD=mysecretpassword mysql`
2. Prepare the .env file in the root of the project. Follow .env.example file to setup the environment variables.
3. Node >= 20

### Steps to setup the project

1. Run `npm i` to install the required packages
2. Run `npm run start:dev` to start the server
