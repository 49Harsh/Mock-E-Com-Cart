require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const connectDB = require('../config/db');

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    description: "Premium noise-cancelling wireless headphones with 30-hour battery life",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    category: "Electronics"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 199.99,
    description: "Fitness tracker with heart rate monitor and GPS",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
    category: "Electronics"
  },
  {
    id: 3,
    name: "Laptop Backpack",
    price: 49.99,
    description: "Durable water-resistant backpack with laptop compartment",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
    category: "Accessories"
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 129.99,
    description: "RGB mechanical gaming keyboard with blue switches",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop",
    category: "Electronics"
  },
  {
    id: 5,
    name: "Wireless Mouse",
    price: 39.99,
    description: "Ergonomic wireless mouse with precision tracking",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop",
    category: "Electronics"
  },
  {
    id: 6,
    name: "Portable Charger",
    price: 29.99,
    description: "20000mAh power bank with fast charging support",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop",
    category: "Accessories"
  },
  {
    id: 7,
    name: "USB-C Hub",
    price: 59.99,
    description: "7-in-1 USB-C hub with HDMI, USB 3.0, and card reader",
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop",
    category: "Accessories"
  },
  {
    id: 8,
    name: "Desk Lamp",
    price: 34.99,
    description: "LED desk lamp with adjustable brightness and color temperature",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop",
    category: "Home"
  },
  {
    id: 9,
    name: "Webcam HD",
    price: 89.99,
    description: "1080p HD webcam with built-in microphone",
    image: "https://images.unsplash.com/photo-1588508065123-287b28e013da?w=500&h=500&fit=crop",
    category: "Electronics"
  },
  {
    id: 10,
    name: "Phone Stand",
    price: 19.99,
    description: "Adjustable aluminum phone and tablet stand",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop",
    category: "Accessories"
  }
];

const seedProducts = async () => {
  try {
    await connectDB();
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');
    
    // Insert new products
    await Product.insertMany(products);
    console.log('Products seeded successfully');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();
