# Role-Based Access Control (RBAC) API

## Overview
This project implements a Role-Based Access Control (RBAC) system using NestJS framework with MySQL database via Sequelize ORM. The system supports user authentication and authorization with different user roles that determine access to various API endpoints.

## Features
- User authentication (register and login)
- JWT-based authentication
- Role-based access control with three roles:
  - Super Admin
  - Admin
  - User
- Task management API with role-specific permissions
- API documentation with Swagger

## Tech Stack
- **Backend Framework**: NestJS (v11)
- **Database**: MySQL
- **ORM**: Sequelize
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Zod
- **API Documentation**: Swagger
- **Password Hashing**: bcrypt


## Project Structure
```
role-based-api/
├── config/              # Database and app configuration
├── src/
│   ├── auth/            # Authentication logic
│   │   ├── guard/       # JWT and role guards
│   │   └── Roles/       # Role-based access control
│   ├── decorators/      # Custom decorators for roles
│   ├── enums/           # Enumerations (e.g., Role)
│   ├── migrations/      # Database migrations
│   ├── schemas/         # Zod validation schemas
│   ├── task/            # Task module
│   ├── user/            # User module
│   ├── app.module.ts    # Main application module
│   └── main.ts          # Entry point
└── test/                # End-to-end tests
```

## Role-Based Permissions

### Super Admin
- Can create tasks
- Can read tasks
- Can delete tasks
- Full system access

### Admin
- Can create tasks
- Can read tasks
- Cannot delete tasks

### User
- Can read tasks only
- Cannot create or delete tasks

## Database Models

### User Model
```json
{
  "id": "UUID",
  "username": "string (unique)",
  "email": "string (unique)",
  "password": "string (hashed)",
  "role": "enum (superAdmin, admin, user)"
}
```

### Task Model
```json
{
  "id": "UUID",
  "name": "string",
  "description": "string",
  "userId": "UUID (foreign key)"
}
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login and get access token

### Tasks
- `POST /task/create` - Create a new task (Super Admin, Admin)
- `GET /task/get-task/:taskId` - Get task by ID (All roles)
- `GET /task/getAll-task` - Get all tasks (All roles)
- `DELETE /task/delete-task/:taskId` - Delete a task (Super Admin only)

### Users
- `GET /user/get` - Get user information (User role)

## Setup Instructions

### Prerequisites
- Node.js (v16 or later)
- MySQL server
- npm or yarn

### Installation
1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Create `.env` file in the root directory with:
   ```
   JWT_SECRET=your_jwt_secret
   PORT=3000
   ```
4. Update database configuration in `config/config.json`

### Running Migrations
```
npm run migration:run
```

### Starting the Application
#### Development Mode
```
npm run start:dev
```

#### Production Mode
```
npm run build
npm run start:prod
```

## API Documentation
Access Swagger documentation at `http://localhost:3000/api` when the application is running.

## Testing
```
npm run test        # Unit tests
npm run test:e2e    # End-to-end tests
```

## License
UNLICENSED