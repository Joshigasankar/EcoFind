const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Helper function to transform database fields to camelCase for frontend
function transformProduct(product) {
  if (!product) return null;
  return {
    id: product.id,
    title: product.title,
    description: product.description,
    category: product.category,
    price: product.price,
    imageUrl: product.image_url,
    inStock: product.in_stock !== undefined ? Boolean(product.in_stock) : true,
    userId: product.user_id,
    createdAt: product.created_at,
    updatedAt: product.updated_at
  };
}

// Get all products
router.get('/', async (req, res) => {
  try {
    const [products] = await db.execute(
      `SELECT p.*, u.first_name, u.last_name, u.email as seller_email 
       FROM products p 
       LEFT JOIN users u ON p.user_id = u.id 
       ORDER BY p.created_at DESC`
    );

    res.json({
      success: true,
      products: products.map(transformProduct)
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error',
      error: error.message 
    });
  }
});

// Get single product by ID
router.get('/:id', async (req, res) => {
  try {
    const productId = req.params.id;

    const [products] = await db.execute(
      `SELECT p.*, u.first_name, u.last_name, u.email as seller_email 
       FROM products p 
       LEFT JOIN users u ON p.user_id = u.id 
       WHERE p.id = ?`,
      [productId]
    );

    if (products.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }

    res.json({
      success: true,
      product: transformProduct(products[0])
    });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error',
      error: error.message 
    });
  }
});

// Create new product
router.post('/', async (req, res) => {
  try {
    const { title, description, category, price, imageUrl, userId, inStock } = req.body;

    // Validate required fields
    if (!title || !price) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide title and price' 
      });
    }

    const [result] = await db.execute(
      `INSERT INTO products (title, description, category, price, image_url, user_id, in_stock) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [title, description || null, category || null, price, imageUrl || null, userId || null, inStock !== undefined ? inStock : true]
    );

    // Fetch the created product
    const [products] = await db.execute(
      `SELECT p.*, u.first_name, u.last_name, u.email as seller_email 
       FROM products p 
       LEFT JOIN users u ON p.user_id = u.id 
       WHERE p.id = ?`,
      [result.insertId]
    );

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product: transformProduct(products[0])
    });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error',
      error: error.message 
    });
  }
});

// Update product
router.put('/:id', async (req, res) => {
  try {
    const productId = req.params.id;
    const { title, description, category, price, imageUrl, inStock } = req.body;

    // Check if product exists
    const [existingProducts] = await db.execute(
      'SELECT id FROM products WHERE id = ?',
      [productId]
    );

    if (existingProducts.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }

    // Update product
    await db.execute(
      `UPDATE products 
       SET title = ?, description = ?, category = ?, price = ?, image_url = ?, in_stock = ?, updated_at = CURRENT_TIMESTAMP 
       WHERE id = ?`,
      [title, description, category, price, imageUrl, inStock !== undefined ? inStock : true, productId]
    );

    // Fetch updated product
    const [products] = await db.execute(
      `SELECT p.*, u.first_name, u.last_name, u.email as seller_email 
       FROM products p 
       LEFT JOIN users u ON p.user_id = u.id 
       WHERE p.id = ?`,
      [productId]
    );

    res.json({
      success: true,
      message: 'Product updated successfully',
      product: transformProduct(products[0])
    });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error',
      error: error.message 
    });
  }
});

// Delete product
router.delete('/:id', async (req, res) => {
  try {
    const productId = req.params.id;

    // Check if product exists
    const [existingProducts] = await db.execute(
      'SELECT id FROM products WHERE id = ?',
      [productId]
    );

    if (existingProducts.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }

    await db.execute('DELETE FROM products WHERE id = ?', [productId]);

    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error',
      error: error.message 
    });
  }
});

module.exports = router;

