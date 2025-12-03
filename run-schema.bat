@echo off
echo Running database schema for EcoFind...
echo.
echo Please enter your MySQL root password when prompted.
echo.

mysql -u root -p < backend\database\schema.sql

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✅ Schema executed successfully!
    echo.
    echo Your database is now ready. You can:
    echo 1. Start the backend server: cd backend ^&^& npm run dev
    echo 2. Start the frontend: npm start
) else (
    echo.
    echo ❌ Error running schema. Please check:
    echo - MySQL server is running
    echo - MySQL root password is correct
    echo - You have proper permissions
)

pause

