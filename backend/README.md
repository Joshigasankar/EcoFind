# EcoFind Backend API

Node.js/Express backend server with MySQL database for the EcoFind application.

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server (v5.7 or higher)
- npm or yarn

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Database

1. Create a MySQL database (or use the provided SQL script):
   ```sql
   CREATE DATABASE ecofind_db;
   ```

2. Run the database schema:
   ```bash
   mysql -u root -p ecofind_db < database/schema.sql
   ```
   Or manually run the SQL commands from `database/schema.sql` in your MySQL client.

### 3. Configure Environment Variables

1. Copy the example environment file:
   ```bash
   copy .env.example .env
   ```
   (On Linux/Mac: `cp .env.example .env`)

2. Edit `.env` file with your database credentials:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=ecofind_db
   DB_PORT=3306
   
   PORT=3000
   
   JWT_SECRET=your_random_secret_key_here
   ```

### 4. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:3000` (or the PORT specified in .env).

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile/:userId` - Get user profile

### Products

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Health Check

- `GET /api/health` - Check if server is running

## Example API Requests

### Register User
```json
POST /api/auth/register
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "category": "Buyer",
  "phone": "1234567890"
}
```

### Login
```json
POST /api/auth/login
{
  "email": "admin@gmail.com",
  "password": "admin123"
}
```

### Create Product
```json
POST /api/products
{
  "title": "Eco-friendly Bag",
  "description": "Sustainable cotton bag",
  "category": "Accessories",
  "price": 29.99,
  "imageUrl": "https://example.com/image.jpg",
  "userId": 1
}
```

## Troubleshooting

- **Database connection error**: Check your MySQL server is running and credentials in `.env` are correct
- **Port already in use**: Change the PORT in `.env` file
- **Module not found**: Run `npm install` again

