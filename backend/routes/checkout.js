const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');

const MOCK_USER_ID = 'mock-user-1';

// POST /api/checkout - Process checkout
router.post('/', async (req, res) => {
  try {
    const { customerName, customerEmail, cartItems } = req.body;
    
    if (!customerName || !customerEmail) {
      return res.status(400).json({ message: 'Customer name and email are required' });
    }
    
    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }
    
    // Calculate total
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Generate order ID
    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    
    // Create order
    const order = new Order({
      orderId,
      userId: MOCK_USER_ID,
      customerName,
      customerEmail,
      items: cartItems.map(item => ({
        productId: item.productId,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      total,
      timestamp: new Date()
    });
    
    await order.save();
    
    // Clear cart
    await Cart.findOneAndUpdate(
      { userId: MOCK_USER_ID },
      { items: [], total: 0 }
    );
    
    // Return receipt
    res.status(201).json({
      success: true,
      receipt: {
        orderId: order.orderId,
        customerName: order.customerName,
        customerEmail: order.customerEmail,
        items: order.items,
        total: order.total,
        timestamp: order.timestamp
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error processing checkout', error: error.message });
  }
});

module.exports = router;
