
# Project Setup and Running Instructions

This document outlines the steps required to set up and run the project. Follow these instructions carefully to ensure a functional environment.

## Prerequisites

- **Node.js** and **Yarn** installed.
- **Docker** and **Docker Compose** installed.
- A **Contentful** space with an ID and access token.
- A **PostgreSQL** database configured (can be managed by Docker).
- A **JWT secret** generated (you can use [jwtsecrets.com](https://jwtsecrets.com/#generator) to create one).

## Environment Configuration

1. **Create the `.env` file**

   In the project's root directory, create a `.env` file with the following content:

   ```env
   CONTENTFUL_SPACE_ID={YOUR_ID}
   CONTENTFUL_ACCESS_TOKEN={YOUR_TOKEN}
   CONTENTFUL_ENVIRONMENT=master
   CONTENTFUL_CONTENT_TYPE=product
   POSTGRES_HOST=postgres_products
   POSTGRES_PORT=5432
   POSTGRES_DB=products_database
   POSTGRES_USER=products_user
   POSTGRES_PASSWORD=products_user!45
   JWT_SECRET={YOUR_GENERATED_SECRET_TOKEN}

Replace {YOUR_ID} and {YOUR_TOKEN} with the values provided by Contentful.
Replace {YOUR_GENERATED_SECRET_TOKEN} with a generated JWT secret.

Install Dependencies

```sh
yarn install
```
Start the project using
```sh
docker-compose up --build
```

Once the containers are running -> run migrations

```sh
docker-compose exec app yarn db:migrate
```

To sync products it's already scheduled but if you want to trigger it manually run:

```sh
docker-compose exec app yarn sync-products
```