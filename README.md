# NestJS TypeScript API

A REST API built with [NestJS](https://nestjs.com/) and TypeScript, using [MongoDB](https://www.mongodb.com/) via [Mongoose](https://mongoosejs.com/) for persistence. The app provides user management and JWT-based authentication (signup and login).

## Features

- **JWT authentication** — Sign up and log in with email/password; receive a signed JWT token on success
- **Password hashing** — Passwords are hashed with bcrypt before storage
- **User CRUD** — Create, read, update, and delete users via REST endpoints
- **MongoDB integration** — User data stored in MongoDB using Mongoose schemas and `@nestjs/mongoose`
- **Environment-based config** — JWT secret and expiry loaded from `.env` via `@nestjs/config`
- **Modular architecture** — Separate `AuthModule` and `UsersModule` for clear separation of concerns
- **TypeScript** — Full type safety across controllers, services, and DTOs
- **Testing setup** — Jest unit tests and e2e tests with Supertest

## Tech Stack

| Layer        | Technology                          |
| ------------ | ----------------------------------- |
| Framework    | NestJS 11                           |
| Language     | TypeScript 5                        |
| Database     | MongoDB + Mongoose 8                |
| Auth         | JWT (`@nestjs/jwt`), Passport       |
| Security     | bcrypt                              |
| Config       | `@nestjs/config`                    |

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) running locally or a remote connection string
- npm (included with Node.js)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
JWT_SECRET=your_super_secret_key
JWT_EXPIRES=1d
PORT=3000
```

| Variable     | Description                          | Example        |
| ------------ | ------------------------------------ | -------------- |
| `JWT_SECRET` | Secret key used to sign JWT tokens   | `mySecretKey`  |
| `JWT_EXPIRES`| Token expiration (e.g. `1d`, `3600`) | `1d`           |
| `PORT`       | Server port (optional, default 3000) | `3000`         |

### 3. Start MongoDB

Ensure MongoDB is running. The app connects to:

```
mongodb://localhost:27017/nestauth
```

To use a different URI, update `MongooseModule.forRoot(...)` in `src/app.module.ts`.

### 4. Run the application

```bash
# development (single run)
npm run start

# development (watch mode)
npm run start:dev

# production
npm run build
npm run start:prod
```

The API will be available at `http://localhost:3000` (or your configured `PORT`).

## API Endpoints

### Health check

| Method | Route | Description        |
| ------ | ----- | ------------------ |
| GET    | `/`   | Returns "Hello World!" |

### Authentication

| Method | Route          | Body                                      | Response        |
| ------ | -------------- | ----------------------------------------- | --------------- |
| POST   | `/auth/signup` | `{ "name", "email", "password" }`         | `{ "token" }`   |
| POST   | `/auth/login`  | `{ "email", "password" }`                 | `{ "token" }`   |

### Users

| Method | Route         | Description              |
| ------ | ------------- | ------------------------ |
| POST   | `/users`      | Create a user            |
| GET    | `/users`      | List all users           |
| GET    | `/users/:id`  | Get user by ID           |
| PATCH  | `/users/:id`  | Update user (partial)    |
| DELETE | `/users/:id`  | Delete user by ID        |

#### Example: Sign up

```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com","password":"secret123"}'
```

#### Example: Log in

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"jane@example.com","password":"secret123"}'
```

## Project Structure

```
src/
├── main.ts                 # Application entry point
├── app.module.ts           # Root module (MongoDB, Config, imports)
├── app.controller.ts       # Root health-check route
├── auth/
│   ├── auth.module.ts      # JWT & Passport setup
│   ├── auth.controller.ts  # /auth/signup, /auth/login
│   ├── auth.service.ts     # Signup, login, token generation
│   └── dto/                # SignUpDto, LoginDto
└── users/
    ├── users.module.ts     # User Mongoose feature module
    ├── users.controller.ts # CRUD routes
    ├── users.service.ts    # User database operations
    ├── entities/
    │   └── user.entity.ts  # Mongoose User schema
    └── dto/                # CreateUserDto, UpdateUserDto
```
