# API Usage Documentation

This document describes how the Admin Panel interacts with the backend Express.js APIs.

## Base URL
All API requests made by the Admin Panel are directed to:
`http://localhost:5000/api/admin`

## Authentication

### `POST /login`
Authenticates the admin and returns a JWT token.
- **Request Body**: `{ "email": "admin@example.com", "password": "password" }`
- **Response**: `{ "token": "jwt_token_here", "admin": { ... } }`

The token must be passed in the `Authorization` header as a Bearer token for all protected endpoints.

### `GET /profile`
Verifies the current token and fetches the admin user profile.

## Generic CRUD Endpoints

The admin panel utilizes a dynamic `CrudModule` that interacts with any given endpoint resource using standard REST conventions.

For example, for the `/packages` module:

### `GET /packages?page=1&limit=10&search=searchTerm`
Fetches a paginated list of packages.

### `POST /packages`
Creates a new package.
- **Request Body**: JSON representation of the package object.

### `PUT /packages/:id`
Updates an existing package.
- **Request Body**: JSON fields to update.

### `DELETE /packages/:id`
Deletes a package.

## List of Supported API Modules

The following base routes are expected to support the generic CRUD operations above:

- `/packages`
- `/categories`
- `/destinations`
- `/countries`
- `/states`
- `/cities`
- `/hotels`
- `/hotel-rooms`
- `/vehicles`
- `/tour-guides`
- `/users`
- `/bookings`
- `/payments`
- `/coupons`
- `/blogs`
- `/gallerys`
- `/testimonials`
- `/faqs`
- `/messages`
- `/settings`
- `/banners`

*Note: Ensure your backend router supports these exact paths and returns pagination metadata within `res.data.pagination` if applicable.*
