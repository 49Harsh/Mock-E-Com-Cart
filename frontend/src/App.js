import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import CheckoutModal from './components/CheckoutModal';
import ReceiptModal from './components/ReceiptModal';
import './App.css';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API_URL}/products`);
      setProducts(response.data);
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    }
  };

  const fetchCart = async () => {
    try {
      const response = await axios.get(`${API_URL}/cart`);
      setCart(response.data);
    } catch (err) {
      console.error('Failed to load cart:', err);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      setLoading(true);
      const response = await axios.post(`${API_URL}/cart`, { productId, quantity });
      setCart(response.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add to cart');
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const response = await axios.delete(`${API_URL}/cart/${productId}`);
      setCart(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to remove from cart');
    }
  };

  const updateQuantity = async (productId, quantity) => {
    try {
      const response = await axios.put(`${API_URL}/cart/${productId}`, { quantity });
      setCart(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update quantity');
    }
  };

  const handleCheckout = async (customerData) => {
    try {
      setLoading(true);
      const response = await axios.post(`${API_URL}/checkout`, {
        customerName: customerData.name,
        customerEmail: customerData.email,
        cartItems: cart.items
      });
      
      setReceipt(response.data.receipt);
      setShowCheckout(false);
      setShowCart(false);
      await fetchCart(); // Refresh cart (should be empty now)
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Checkout failed');
    } finally {
      setLoading(false);
    }
  };

  const cartItemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="App">
      <header className="header">
        <div className="container">
          <h1>🛒 Nexora E-Commerce</h1>
          <button 
            className="cart-button"
            onClick={() => setShowCart(!showCart)}
          >
            Cart ({cartItemCount})
          </button>
        </div>
      </header>

      {error && (
        <div className="error-banner">
          {error}
          <button onClick={() => setError('')}>×</button>
        </div>
      )}

      <main className="container">
        {showCart ? (
          <Cart
            cart={cart}
            onClose={() => setShowCart(false)}
            onRemove={removeFromCart}
            onUpdateQuantity={updateQuantity}
            onCheckout={() => setShowCheckout(true)}
          />
        ) : (
          <ProductGrid
            products={products}
            onAddToCart={addToCart}
            loading={loading}
          />
        )}
      </main>

      {showCheckout && (
        <CheckoutModal
          cart={cart}
          onClose={() => setShowCheckout(false)}
          onSubmit={handleCheckout}
          loading={loading}
        />
      )}

      {receipt && (
        <ReceiptModal
          receipt={receipt}
          onClose={() => setReceipt(null)}
        />
      )}
    </div>
  );
}

export default App;
