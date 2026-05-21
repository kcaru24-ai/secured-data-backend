# Secured Data Backend

Backend API for the secured-data frontend application.

## Features

- JWT authentication and role-based access control
- Secure user management
- Secure data storage endpoints for authenticated users
- Validation, logging, error handling, rate limiting, and CORS support
- MongoDB integration with Mongoose

## Environment Variables

Create a `.env` file containing:

```env
PORT=4000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/secured_data
JWT_SECRET=replace_with_a_secure_secret
JWT_EXPIRES_IN=1h
LOG_LEVEL=info
CORS_ORIGIN=http://localhost:3000
```

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

## API Endpoints

### Auth

- `POST /api/auth/register`
  - Body: `{ name, email, password }`
- `POST /api/auth/login`
  - Body: `{ email, password }`

### User

- `GET /api/users/me` - Current authenticated user
- `GET /api/users` - List all users (admin only)
- `GET /api/users/:id` - Get user by ID (admin only)
- `PATCH /api/users/:id` - Update user data (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)

### Secure Data

- `GET /api/secure-data` - List secure records for authenticated user
- `POST /api/secure-data`
  - Body: `{ title, data, description?, tags?, isEncrypted? }`
- `GET /api/secure-data/:id` - Retrieve a single secure record
- `PATCH /api/secure-data/:id` - Update a secure record
- `DELETE /api/secure-data/:id` - Delete a secure record

## Frontend Integration

Configure the frontend to send requests to this backend URL and include the JWT token in `Authorization: Bearer <token>` headers.

For example, connect the frontend to `http://localhost:4000` and use the secure-data endpoints to store and manage encrypted user data.
