-- Migration script to add in_stock column to existing products table
-- Run this if you already have the products table without the in_stock column

USE ecofind_db;

-- Add in_stock column if it doesn't exist
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS in_stock BOOLEAN DEFAULT TRUE AFTER image_url;

-- Update existing products to be in stock by default
UPDATE products SET in_stock = TRUE WHERE in_stock IS NULL;

-- Add index for better query performance
CREATE INDEX IF NOT EXISTS idx_in_stock ON products(in_stock);

