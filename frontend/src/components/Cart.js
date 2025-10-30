import React from 'react';
import './Cart.css';

function Cart({ cart, onClose, onRemove, onUpdateQuantity, onCheckout }) {
  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="cart-container">
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="close-btn" onClick={onClose}>← Back to Products</button>
        </div>
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button className="btn-primary" onClick={onClose}>Continue Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Your Cart</h2>
        <button className="close-btn" onClick={onClose}>← Back to Products</button>
      </div>

      <div className="cart-items">
        {cart.items.map((item) => (
          <div key={item.productId} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <p className="cart-item-price">${item.price.toFixed(2)} each</p>
            </div>
            <div className="cart-item-actions">
              <div className="quantity-controls">
                <button 
                  onClick={() => onUpdateQuantity(item.productId, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)}>
                  +
                </button>
              </div>
              <p className="cart-item-subtotal">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <button 
                className="remove-btn"
                onClick={() => onRemove(item.productId)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="cart-total">
          <h3>Total:</h3>
          <h3>${cart.total.toFixed(2)}</h3>
        </div>
        <button className="checkout-btn" onClick={onCheckout}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;
