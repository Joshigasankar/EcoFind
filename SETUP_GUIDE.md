# Quick Setup Guide

Follow these steps to connect your Angular frontend to the MySQL backend:

## 1. Database Setup (5 minutes)

1. **Open MySQL Command Line or MySQL Workbench**

2. **Create the database:**
   ```sql
   CREATE DATABASE ecofind_db;
   ```

3. **Run the schema:**
   - Copy all content from `backend/database/schema.sql`
   - Paste and execute it in your MySQL client
   - OR use command line:
     ```bash
     mysql -u root -p ecofind_db < backend/database/schema.sql
     ```

## 2. Backend Setup (3 minutes)

1. **Open a terminal and go to backend folder:**
   ```bash
   cd backend
   ```

2. **Install backend dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file in backend folder:**
   - Copy `backend/env.example.txt`
   - Rename it to `.env`
   - Update with your MySQL password:
     ```
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=your_mysql_password_here
     DB_NAME=ecofind_db
     DB_PORT=3306
     
     PORT=3000
     
     JWT_SECRET=any_random_string_here
     ```

4. **Start the backend server:**
   ```bash
   npm run dev
   ```
   
   You should see: `✅ Connected to MySQL database successfully!`
   And: `🚀 Server is running on http://localhost:3000`

## 3. Frontend Setup (Already Done!)

The frontend is already configured. Just start it:

1. **Open a NEW terminal** (keep backend running)

2. **Go to project root:**
   ```bash
   cd ..  (if you're in backend folder)
   ```

3. **Start Angular dev server:**
   ```bash
   npm start
   ```

4. **Open browser:** `http://localhost:4200`

## Test the Connection

1. **Login with default admin:**
   - Email: `admin@gmail.com`
   - Password: `admin123`

2. **Or register a new user:**
   - Go to Register page
   - Fill the form
   - Password must be at least 6 characters

3. **Add a product:**
   - After login, go to Add Product page
   - Fill the form and submit

4. **View products:**
   - Check the Product List page

## Troubleshooting

### Backend won't start?
- Check MySQL is running
- Verify database credentials in `.env`
- Make sure port 3000 is not in use

### Can't connect to database?
- Verify database exists: `SHOW DATABASES;`
- Check user has permissions
- Verify password in `.env` is correct

### Frontend shows connection error?
- Make sure backend is running on port 3000
- Check browser console for errors
- Verify `src/environments/environment.ts` has correct API URL

### Port conflicts?
- Backend: Change PORT in `backend/.env`
- Frontend: Use `ng serve --port 4201` (or any other port)

## What's Connected?

✅ **Login** → Backend `/api/auth/login`
✅ **Register** → Backend `/api/auth/register`
✅ **Add Product** → Backend `/api/products` (POST)
✅ **Product List** → Backend `/api/products` (GET)
✅ **User Profile** → Backend `/api/auth/profile/:id`

## Need Help?

- Check the full README.md for detailed information
- Check backend/README.md for backend-specific details
- Check browser console (F12) for errors
- Check backend terminal for server errors

