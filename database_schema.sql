-- Products Table Schema for EcoFind Application
-- This schema supports the product listing and management features

-- Drop table if exists (for development/reset purposes)
-- DROP TABLE IF EXISTS products;

-- Create Products Table
CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,
    price DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
    imageUrl VARCHAR(500),
    inStock BOOLEAN DEFAULT TRUE,
    userId INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Indexes for better query performance
    INDEX idx_category (category),
    INDEX idx_userId (userId),
    INDEX idx_inStock (inStock),
    INDEX idx_created_at (created_at)
);

-- Sample data (optional - for testing)
INSERT INTO products (title, description, category, price, imageUrl, inStock, userId) VALUES
('Organic Cotton T-Shirt', 'Comfortable and eco-friendly cotton t-shirt', 'Clothing', 499.00, 'https://example.com/tshirt.jpg', TRUE, NULL),
('Sustainable Bamboo Laptop Stand', 'Eco-friendly bamboo laptop stand for your workspace', 'Electronics', 1299.00, 'https://example.com/laptopstand.jpg', TRUE, NULL),
('Eco-Friendly Notebook Set', 'Recycled paper notebook set for sustainable writing', 'Books', 299.00, 'https://example.com/notebook.jpg', TRUE, NULL);

