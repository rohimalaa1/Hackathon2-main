import React, { useState } from 'react';

function PaymentModal({ product, onClose, onSuccess }) {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [processing, setProcessing] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (paymentMethod === 'card') {
      if (!cardNumber || !expiryDate || !cvv || !cardName) {
        alert('❌ Please fill all card details');
        return;
      }
      if (cardNumber.length < 16) {
        alert('❌ Invalid card number');
        return;
      }
      if (cvv.length < 3) {
        alert('❌ Invalid CVV');
        return;
      }
    }

    setProcessing(true);
    
    // محاكاة معالجة الدفع
    setTimeout(() => {
      setProcessing(false);
      alert(`✅ Payment successful! You have purchased ${product?.name} for ${product?.price}`);
      onSuccess();
    }, 2000);
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return v;
  };

  return (
    <div className="container my-5">
      <div className="card shadow-lg border-0 rounded-4 p-4">
        <h2 className="text-center mb-3">💳 Complete Payment</h2>
        <p className="text-center text-muted">
          You are paying for: <strong>{product?.name || "Food item"}</strong><br />
          Total: <strong className="text-success fs-4">{product?.price || "0 EG"}</strong>
        </p>

        <div className="row mt-4">
          {/* Payment Methods */}
          <div className="col-md-4 mb-3">
            <div 
              className={`card p-3 text-center cursor-pointer ${paymentMethod === 'card' ? 'border-success border-3 shadow' : 'border'}`}
              onClick={() => setPaymentMethod('card')}
              style={{ cursor: 'pointer' }}
            >
              <h3>💳</h3>
              <h5>Credit Card</h5>
              <p className="text-muted small">Visa • Mastercard • Meeza</p>
            </div>
          </div>
          
          <div className="col-md-4 mb-3">
            <div 
              className={`card p-3 text-center cursor-pointer ${paymentMethod === 'wallet' ? 'border-success border-3 shadow' : 'border'}`}
              onClick={() => setPaymentMethod('wallet')}
              style={{ cursor: 'pointer' }}
            >
              <h3>📱</h3>
              <h5>Digital Wallet</h5>
              <p className="text-muted small">Vodafone Cash • Orange Money • Etisalat</p>
            </div>
          </div>
          
          <div className="col-md-4 mb-3">
            <div 
              className={`card p-3 text-center cursor-pointer ${paymentMethod === 'cod' ? 'border-success border-3 shadow' : 'border'}`}
              onClick={() => setPaymentMethod('cod')}
              style={{ cursor: 'pointer' }}
            >
              <h3>🚚</h3>
              <h5>Cash on Delivery</h5>
              <p className="text-muted small">Pay when you receive</p>
            </div>
          </div>
        </div>

        {/* Payment Form */}
        <form onSubmit={handleSubmit} className="mt-4">
          {paymentMethod === 'card' && (
            <div className="card p-4 bg-light">
              <div className="mb-3">
                <label className="form-label fw-bold">Card Number</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  maxLength="19"
                />
              </div>
              
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-bold">Expiry Date</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="MM/YY"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                    maxLength="5"
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-bold">CVV</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="123"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/[^0-9]/g, '').slice(0, 3))}
                    maxLength="3"
                  />
                </div>
              </div>
              
              <div className="mb-3">
                <label className="form-label fw-bold">Cardholder Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="John Doe"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                />
              </div>
            </div>
          )}

          {paymentMethod === 'wallet' && (
            <div className="card p-4 bg-light">
              <div className="mb-3">
                <label className="form-label fw-bold">Mobile Number</label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="01XXXXXXXXX"
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-bold">Select Provider</label>
                <select className="form-select">
                  <option>Vodafone Cash</option>
                  <option>Orange Money</option>
                  <option>Etisalat Cash</option>
                  <option>We Pay</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label fw-bold">PIN Code</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter your PIN"
                  maxLength="6"
                />
              </div>
            </div>
          )}

          {paymentMethod === 'cod' && (
            <div className="card p-4 bg-light text-center">
              <h5>🚚 Cash on Delivery</h5>
              <p>You will pay when your order arrives at your doorstep</p>
              <div className="alert alert-info mt-3">
                <strong>Delivery Details:</strong><br />
                No additional fees • 30-45 min delivery • Track your order
              </div>
            </div>
          )}

          <div className="d-flex gap-3 mt-4">
            <button 
              type="submit" 
              className="btn btn-success flex-grow-1 py-2"
              disabled={processing}
            >
              {processing ? (
                <span>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Processing...
                </span>
              ) : (
                `Pay ${product?.price || "0 EG"} 💳`
              )}
            </button>
            <button 
              type="button" 
              className="btn btn-outline-secondary px-4"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PaymentModal;