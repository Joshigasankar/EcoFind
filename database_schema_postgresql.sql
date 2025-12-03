-- Products Table Schema for EcoFind Application (PostgreSQL Version)
-- This schema supports the product listing and management features

-- Drop table if exists (for development/reset purposes)
-- DROP TABLE IF EXISTS products CASCADE;

-- Create Products Table
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,
    price DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
    imageUrl VARCHAR(500),
    inStock BOOLEAN DEFAULT TRUE,
    userId INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create trigger for updating updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create indexes for better query performance
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_userId ON products(userId);
CREATE INDEX idx_products_inStock ON products(inStock);
CREATE INDEX idx_products_created_at ON products(created_at);

-- Sample data (optional - for testing)
INSERT INTO products (title, description, category, price, imageUrl, inStock, userId) VALUES
('Organic Cotton T-Shirt', 'Comfortable and eco-friendly cotton t-shirt', 'Clothing', 499.00, 'https://example.com/tshirt.jpg', TRUE, NULL),
('Sustainable Bamboo Laptop Stand', 'Eco-friendly bamboo laptop stand for your workspace', 'Electronics', 1299.00, 'https://example.com/laptopstand.jpg', TRUE, NULL),
('Eco-Friendly Notebook Set', 'Recycled paper notebook set for sustainable writing', 'Books', 299.00, 'https://example.com/notebook.jpg', TRUE, NULL);

