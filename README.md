# EcoFind - Full Stack Application

A full-stack eco-friendly marketplace application built with Angular frontend and Node.js/Express backend connected to MySQL database.

## Project Structure

```
ecofind/
├── backend/                 # Node.js/Express backend server
│   ├── config/             # Database configuration
│   ├── database/           # SQL schema files
│   ├── routes/             # API routes (auth, products)
│   ├── server.js           # Main server file
│   └── package.json        # Backend dependencies
├── src/                    # Angular frontend
│   ├── app/               # Angular components and services
│   ├── environments/      # Environment configuration
│   └── ...
└── README.md              # This file
```

## Features

- User Authentication (Register/Login)
- Product Management (CRUD operations)
- MySQL Database Integration
- RESTful API Backend
- Responsive Angular Frontend

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MySQL Server** (v5.7 or higher) - [Download](https://dev.mysql.com/downloads/)
- **npm** (comes with Node.js)
- **Angular CLI** (optional, can use npm scripts)

## Setup Instructions

### Step 1: Database Setup

1. **Start MySQL Server** (if not already running)

2. **Create the Database:**
   ```sql
   CREATE DATABASE ecofind_db;
   ```

3. **Run the Schema:**
   ```bash
   mysql -u root -p ecofind_db < backend/database/schema.sql
   ```
   
   Or manually run the SQL commands from `backend/database/schema.sql` in your MySQL client.

   This will create:
   - `users` table for user accounts
   - `products` table for products
   - A default admin user (email: `admin@gmail.com`, password: `admin123`)

### Step 2: Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   
   Create a `.env` file in the `backend` directory:
   ```bash
   # Copy the example file
   copy env.example.txt .env
   ```
   
   On Linux/Mac:
   ```bash
   cp env.example.txt .env
   ```
   
   Edit `.env` with your MySQL credentials:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=ecofind_db
   DB_PORT=3306
   
   PORT=3000
   
   JWT_SECRET=your_random_secret_key_here
   ```

4. **Start the backend server:**
   ```bash
   # Development mode (with auto-reload)
   npm run dev
   
   # Or production mode
   npm start
   ```

   The backend server will start on `http://localhost:3000`

### Step 3: Frontend Setup

1. **Navigate back to project root:**
   ```bash
   cd ..
   ```

2. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

3. **Configure API URL:**
   
   The API URL is configured in `src/environments/environment.ts`. 
   Make sure it matches your backend server:
   ```typescript
   apiUrl: 'http://localhost:3000/api'
   ```

4. **Start the Angular development server:**
   ```bash
   npm start
   # or
   ng serve
   ```

   The frontend will be available at `http://localhost:4200`

## Running the Application

1. **Start MySQL Server** (if not running)

2. **Start Backend Server:**
   ```bash
   cd backend
   npm run dev
   ```

3. **Start Frontend Server** (in a new terminal):
   ```bash
   npm start
   ```

4. **Open your browser** and navigate to `http://localhost:4200`

## Default Login Credentials

- **Email:** `admin@gmail.com`
- **Password:** `admin123`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile/:userId` - Get user profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Health Check
- `GET /api/health` - Check server status

## Troubleshooting

### Backend Issues

- **Database connection error:**
  - Verify MySQL server is running
  - Check database credentials in `.env` file
  - Ensure database `ecofind_db` exists

- **Port 3000 already in use:**
  - Change PORT in `.env` file
  - Or stop the process using port 3000

- **Module not found:**
  - Run `npm install` again in backend directory

### Frontend Issues

- **Cannot connect to backend:**
  - Verify backend server is running on port 3000
  - Check CORS is enabled (already configured)
  - Verify API URL in `src/environments/environment.ts`

- **Angular build errors:**
  - Run `npm install` again
  - Clear `node_modules` and reinstall if needed

## Development

### Backend Development
- The backend uses `nodemon` for auto-reload during development
- API routes are organized in `backend/routes/` directory
- Database connection uses connection pooling

### Frontend Development
- Angular components are in `src/app/`
- Services for API calls: `auth.service.ts` and `prdtservice.ts`
- Environment files for different configurations

## Security Notes

⚠️ **Important for Production:**

1. Change the default admin password
2. Use strong JWT_SECRET in `.env`
3. Enable HTTPS in production
4. Hash all passwords (new registrations already use bcrypt)
5. Implement proper authentication middleware
6. Add input validation and sanitization
7. Use environment-specific database credentials

## Technology Stack

- **Frontend:** Angular 20, TypeScript, Bootstrap 5
- **Backend:** Node.js, Express.js
- **Database:** MySQL
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs

## License

This project is for educational purposes.

## Support

If you encounter any issues, please check:
1. All prerequisites are installed
2. MySQL server is running
3. Database is created and schema is applied
4. Environment variables are configured correctly
5. Both backend and frontend servers are running
