-- Create database (run this first if database doesn't exist)
CREATE DATABASE IF NOT EXISTS ecofind_db;
USE ecofind_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100),
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    bio TEXT,
    category VARCHAR(100),
    location VARCHAR(255),
    tags VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    price DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
    image_url VARCHAR(500),
    in_stock BOOLEAN DEFAULT TRUE,
    user_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_category (category),
    INDEX idx_user_id (user_id),
    INDEX idx_in_stock (in_stock)
);

-- Insert sample data (optional)
-- Insert a default admin user (password: admin123)
-- For initial setup, password is stored as plain text for backward compatibility
-- After first login, you should update it with a hashed password in production
INSERT INTO users (first_name, last_name, email, password, category) 
VALUES ('Admin', 'User', 'admin@gmail.com', 'admin123', 'Admin')
ON DUPLICATE KEY UPDATE email=email;

