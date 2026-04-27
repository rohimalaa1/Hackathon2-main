import React from 'react';

function PaymentSuccess({ onClose }) {
  return (
    <div className="container my-5">
      <div className="card shadow-lg border-0 rounded-4 p-5 text-center">
        <div className="mb-4">
          <span style={{ fontSize: '80px' }}>🎉</span>
        </div>
        <h1 className="text-success mb-3">Payment Successful!</h1>
        <p className="lead">Thank you for your purchase.</p>
        <p className="text-muted">Your order has been confirmed and is being prepared.</p>
        <hr />
        <p>You will receive a confirmation email shortly.</p>
        <button className="btn btn-primary mt-3 px-4" onClick={onClose}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default PaymentSuccess;