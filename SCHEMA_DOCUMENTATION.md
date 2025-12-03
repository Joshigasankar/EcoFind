# Database Schema Documentation

## Products Table

This table stores all product information for the EcoFind application.

### Table Structure

| Column Name | Data Type | Constraints | Description |
|------------|-----------|-------------|-------------|
| `id` | INT/SERIAL | PRIMARY KEY, AUTO_INCREMENT | Unique identifier for each product |
| `title` | VARCHAR(255) | NOT NULL | Product name/title |
| `description` | TEXT | NULLABLE | Detailed product description |
| `category` | VARCHAR(50) | NOT NULL | Product category (Books, Clothing, Electronics, etc.) |
| `price` | DECIMAL(10, 2) | NOT NULL, CHECK (>= 0) | Product price in Indian Rupees (₹) |
| `imageUrl` | VARCHAR(500) | NULLABLE | URL to product image |
| `inStock` | BOOLEAN | DEFAULT TRUE | Availability status of the product |
| `userId` | INT/INTEGER | NULLABLE | ID of the user who created the product (for future user-product relationship) |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record creation timestamp |
| `updated_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Last update timestamp |

### Indexes

- `idx_category` - For filtering products by category
- `idx_userId` - For finding products by user/creator
- `idx_inStock` - For filtering by availability status
- `idx_created_at` - For sorting products by creation date

### Relationships

- `userId` can reference a users table (if implemented in the future)
- Currently, products can exist independently of users

### Category Values

Based on the application code, valid categories include:
- `Books`
- `Clothing`
- `Electronics`
- Other categories can be added as needed

### Notes

- The `price` field stores decimal values to support currency with precision
- The `inStock` field defaults to `TRUE` for new products
- The `userId` field is optional and can be `NULL` for products without an assigned creator
- Timestamps are automatically managed by the database

