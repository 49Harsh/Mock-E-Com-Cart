import React from 'react';
import './Modal.css';

function ReceiptModal({ receipt, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content receipt-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>✓ Order Confirmed!</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="receipt-content">
          <div className="receipt-info">
            <p><strong>Order ID:</strong> {receipt.orderId}</p>
            <p><strong>Customer:</strong> {receipt.customerName}</p>
            <p><strong>Email:</strong> {receipt.customerEmail}</p>
            <p><strong>Date:</strong> {new Date(receipt.timestamp).toLocaleString()}</p>
          </div>

          <div className="receipt-items">
            <h3>Items Purchased</h3>
            {receipt.items.map((item, index) => (
              <div key={index} className="receipt-item">
                <span>{item.name} x {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="receipt-total">
            <h3>Total Paid:</h3>
            <h3>${receipt.total.toFixed(2)}</h3>
          </div>

          <p className="receipt-note">
            A confirmation email has been sent to {receipt.customerEmail}
          </p>
        </div>

        <div className="modal-actions">
          <button className="btn-primary" onClick={onClose}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReceiptModal;
