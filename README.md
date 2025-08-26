# Booking System API

This repository contains the backend API for a customizable appointment booking platform,
built using Node.js and TypeScript with the NestJS framework.

The API is designed to support service-based businesses such as
freelancers, consultants, salons, clinics, tutors, and more.

It provides robust functionality for managing appointments, clients, staff, and services,
with features tailored for scalability and adaptability across various industries.

## Docker

A pre-built image is available on DockerHub: [davenchy/booking-system-api](https://hub.docker.com/r/davenchy/booking-system-api)

Check the `full-setup.yml` file for a full docker compose setup.

```bash
docker compose -f full-setup.yml up
```

### Build From Source

```bash
docker buildx build -t davenchy/booking-system-api:latest .
```

## Project setup

- Clone the repo

```bash
git clone https://github.com/Davenchy/booking_system_api.git
cd booking_system_api
```

- Install dependencies

```bash
pnpm install
```

- Create and start a **Postgres Database** container using **Docker**.

> Check the `docker-compose.yml` file for the database container.

```bash
pnpm db:start
```

> Check the `package.json` file for more database related scripts.

- Run migrations

```bash
pnpm db:migrate
```

- Run the dev server

```bash
pnpm start:dev
```

## Documentation

Clone, setup, and run the server as described above, then visit
[http://localhost:3000/api](http://localhost:3000/api)

From the Scalar UI, you can download the OpenAPI specification, then open it in
any other API client of your choice.

## Run tests

```bash
pnpm test:e2e
```
