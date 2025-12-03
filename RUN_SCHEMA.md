# How to Run the Database Schema

Follow these steps to set up your MySQL database for EcoFind:

## Prerequisites
- MySQL Server must be installed and running
- You should know your MySQL root password (or have database credentials)

## Option 1: Using MySQL Command Line (Recommended)

### Step 1: Open Command Prompt or PowerShell
Press `Win + R`, type `cmd` or `powershell`, and press Enter.

### Step 2: Navigate to your project directory
```bash
cd C:\temp\ecofind
```

### Step 3: Run the schema file

**If you DON'T have the database yet:**
```bash
mysql -u root -p < backend\database\schema.sql
```

**If you already have the database and just need to add the in_stock column:**
```bash
mysql -u root -p < backend\database\add_inStock_migration.sql
```

When prompted, enter your MySQL root password.

---

## Option 2: Using MySQL Workbench (GUI)

### Step 1: Open MySQL Workbench
1. Launch MySQL Workbench
2. Connect to your MySQL server (usually "Local instance MySQL80" or similar)

### Step 2: Open the schema file
1. Click `File` → `Open SQL Script`
2. Navigate to: `C:\temp\ecofind\backend\database\schema.sql`
3. Click Open

### Step 3: Execute the script
1. Click the ⚡ Execute button (or press `Ctrl + Shift + Enter`)
2. Wait for "Script executed successfully" message

### Step 4 (If needed): Run migration for in_stock column
If your products table already exists, also run:
1. `File` → `Open SQL Script`
2. Navigate to: `C:\temp\ecofind\backend\database\add_inStock_migration.sql`
3. Execute it

---

## Option 3: Using MySQL Command Line Inside MySQL

### Step 1: Connect to MySQL
```bash
mysql -u root -p
```
Enter your password when prompted.

### Step 2: Run the commands manually
```sql
CREATE DATABASE IF NOT EXISTS ecofind_db;
USE ecofind_db;
```

Then copy and paste the contents of `backend\database\schema.sql` into the MySQL prompt, or use:
```sql
SOURCE C:/temp/ecofind/backend/database/schema.sql;
```

**Note:** Use forward slashes `/` in the path when using SOURCE command in MySQL.

---

## Verify the Setup

After running the schema, verify it worked:

```sql
USE ecofind_db;
SHOW TABLES;
DESCRIBE products;
```

You should see:
- `users` table
- `products` table with columns including `in_stock`

---

## Troubleshooting

### Error: "Access denied"
- Make sure you're using the correct MySQL username and password
- Try: `mysql -u root -p` and enter password when prompted

### Error: "Database already exists"
- This is fine! The script uses `CREATE DATABASE IF NOT EXISTS`
- Continue with the rest of the schema

### Error: "Table already exists"
- If you need to update the table (add in_stock column), run:
  ```bash
  mysql -u root -p < backend\database\add_inStock_migration.sql
  ```

### MySQL not found in command line
- Make sure MySQL is added to your PATH environment variable
- Or use the full path: `C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe`

---

## Next Steps

After running the schema:
1. Configure your backend `.env` file (copy from `backend\env.example.txt`)
2. Start the backend server: `cd backend && npm run dev`
3. Start the frontend: `npm start`

