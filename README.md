# Store Rating Platform

A full-stack application for rating stores, built with Node.js, Express, MySQL, and React.

## Features
- **Admin**: Add stores/users, view platform metrics.
- **Normal User**: Browse and search stores, submit/update ratings (1-5).
- **Store Owner**: View store performance and detailed rater history.
- **Security**: JWT authentication, bcrypt password hashing, Sequelize ORM.

## Setup Instructions

### 1. Prerequisites
- Node.js installed
- MySQL Server installed and running

### 2. Backend Setup
1. Navigate to the `backend` folder.
2. Create a MySQL database named `store_rating_db`.
3. Update `.env` with your DB credentials.
4. Install dependencies: `npm install`
5. Run the server: `node src/index.js` (or use `nodemon`).

### 3. Frontend Setup
1. Navigate to the `frontend` folder.
2. Install dependencies: `npm install`
3. Start the React app: `npm run dev`

### 4. Default Admin Account
(You can add this manually to the DB to start)
```sql
INSERT INTO users (name, email, password, address, role) 
VALUES ('System Administrator', 'admin@example.com', '$2b$10$wIu0mUnp0D.qfX0Lq0J0u.mBvH8O8rJtG1I0K0L0M0N0O0P0Q0R0S', 'Admin HQ', 'ADMIN');
```
*Note: Password 'Admin@123' hashed with bcrypt should be used or register a user and change role in DB.*

## API Endpoints

### Auth
- `POST /api/auth/register` - Public signup (USER role)
- `POST /api/auth/login` - Authenticate
- `PUT /api/auth/update-password` - Update current password

### Admin
- `GET /api/admin/dashboard` - Stats
- `GET /api/admin/users` - List all users
- `GET /api/admin/stores` - List all stores with avg rating
- `POST /api/admin/users` - Create any user role
- `POST /api/admin/stores` - Create a new store

### User
- `GET /api/user/stores` - List and search stores
- `POST /api/user/rate` - Submit or update rating

### Store Owner
- `GET /api/store-owner/dashboard` - View store metrics and raters
