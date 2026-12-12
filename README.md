# MongoDB Node.js Express.js Shop

A manually coded learning project: an online shop with a **React** frontend, a **Node.js + Express** backend and data stored in **MongoDB Atlas**.

## Features

- Product list loaded from MongoDB, with pagination and sorting by price.
- Single product page.
- Create, edit and delete products (CRUD).
- Prices are stored as `Decimal128` to avoid floating-point rounding errors.
- Signup and login with a JWT token (passwords are hashed with `bcryptjs`).

## Tech stack

| Part     | Stack                                               |
| -------- | --------------------------------------------------- |
| Frontend | React 16, React Router 4, axios, Create React App 5 |
| Backend  | Node.js, Express 4, official MongoDB driver 7       |
| Database | MongoDB Atlas                                       |
| Security | jsonwebtoken 9, bcryptjs, secrets kept in `.env`    |

## Project structure

```
backend/
  app.js            # Express server, starts after the DB connection is ready
  db.js             # Single shared MongoDB connection (initDb / getDb)
  routes/
    products.js     # CRUD + pagination for products
    auth.js         # Signup / login with JWT
  images/           # Product images served at /images
  .env.example      # Template for backend secrets
src/
  pages/            # Products list, single product, edit product, auth
  components/       # UI components, including Pagination
```

## Getting started

Requires **Node.js 20.6+**: the backend loads `.env` with the built-in `--env-file` flag.

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create the secrets file:
   ```bash
   cp backend/.env.example backend/.env
   ```
   and fill in your own values in `backend/.env`:
   - `MONGODB_URI`: your MongoDB Atlas connection string (the database name goes after the last `/`);
   - `JWT_SECRET`: any long random string.
3. Start the backend (http://localhost:3100):
   ```bash
   npm run start:server
   ```
4. In a second terminal, start the frontend (http://localhost:3000):
   ```bash
   npm start
   ```

## API

| Method   | Path               | Description                                              |
| -------- | ------------------ | -------------------------------------------------------- |
| `GET`    | `/products?page=N` | One page of products: `{ products, totalCount, pageSize }` |
| `GET`    | `/products/:id`    | A single product                                         |
| `POST`   | `/products`        | Add a product                                            |
| `PATCH`  | `/products/:id`    | Update a product                                         |
| `DELETE` | `/products/:id`    | Delete a product                                         |
| `POST`   | `/signup`          | Sign up, returns a JWT                                   |
| `POST`   | `/login`           | Log in, returns a JWT                                    |

## What was built on top of the starter project

- **Dependencies updated for current Node.js:** `react-scripts` 1 → 5 (webpack 5) and `jsonwebtoken` 8 → 9. The old versions no longer ran on recent Node releases.
- **MongoDB connected:** one shared connection for the whole server via `db.js`; the server starts only after the database is ready.
- **Products moved from a dummy array to the database:** full CRUD through the MongoDB driver.
- **Pagination:** the backend returns one page of products plus the total count, and the frontend shows page buttons (responsive and touch-friendly).
- **Secrets moved to `backend/.env`:** the connection string and the JWT secret are no longer stored in the code, and `.env` is listed in `.gitignore`.
