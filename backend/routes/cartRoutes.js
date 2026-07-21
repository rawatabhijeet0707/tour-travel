const express = require('express');
const router = express.Router();
const controller = require('../controllers/CartController');
const jwt = require('jsonwebtoken');

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
    req.userId = decoded.id;
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Invalid token' });
  }
};

// Get cart total (must be before /:userId to avoid conflict)
router.get('/total/:userId', authenticateToken, controller.getCartTotal);

// Get user's cart
router.get('/:userId', authenticateToken, controller.getCart);

// Add item to cart
router.post('/', authenticateToken, controller.addToCart);

// Update cart item
router.put('/:id', authenticateToken, controller.updateCartItem);

// Remove item from cart
router.delete('/:id', authenticateToken, controller.removeFromCart);

// Clear cart
router.delete('/clear/:userId', authenticateToken, controller.clearCart);

module.exports = router;
