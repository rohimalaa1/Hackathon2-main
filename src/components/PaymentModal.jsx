import React, { useState } from 'react';
import { createOrderAPI } from '../services/api';

function PaymentModal({ product, onClose, onSuccess }) {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [walletPhone, setWalletPhone] = useState('');
  const [walletProvider, setWalletProvider] = useState('Vodafone Cash');
  const [processing, setProcessing] = useState(false);

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/\D/g, '');
    const parts = [];
    for (let i = 0; i < v.length; i += 4) parts.push(v.substring(i, i + 4));
    return parts.join(' ');
  };

  // استخرج الرقم من السعر زي "60 EG" → 60
  const getPriceValue = () => {
    if (!product?.price) return 0;
    return parseFloat(String(product.price).replace(/[^0-9.]/g, '')) || 0;
  };

  // const handleSubmit = async () => {
  //   if (!localStorage.getItem('token')) {
  //     return alert('❌ Please login first to place an order');
  //   }
  //   if (paymentMethod === 'card' && (!cardNumber || !expiryDate || !cvv || !cardName)) {
  //     return alert('❌ Please fill all card details');
  //   }
const handleSubmit = async () => {
  const token = localStorage.getItem('token');
  if (!token) {
    alert('⚠️ Please login first to complete your purchase!');
    return;
  }
    setProcessing(true);
    try {
      const paymentDetails = paymentMethod === 'card'
        ? { cardLastFour: cardNumber.replace(/\s/g, '').slice(-4) }
        : { walletProvider, walletPhone };

      const data = await createOrderAPI(
        [{
          productId: null,           // hardcoded مش في الداتابيز
          name: product?.name,
          price: getPriceValue(),
          quantity: 1,
          img: product?.image || product?.img || ''
        }],
        paymentMethod,
        paymentDetails
      );

      if (data.success) {
        onSuccess();
      } else {
        alert(`❌ ${data.message}`);
      }
    } catch {
      alert('❌ Server error, make sure you are logged in');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="container my-5">
      <div className="card shadow-lg border-0 rounded-4 p-4">
        <h2 className="text-center mb-3">💳 Complete Payment</h2>
        <p className="text-center text-muted">
          Paying for: <strong>{product?.name}</strong><br />
          Total: <strong className="text-success fs-4">{product?.price}</strong>
        </p>

        <div className="row mt-4">
          {[
            { key: 'card',   icon: '💳', title: 'Credit Card',       sub: 'Visa • Mastercard • Meeza' },
            { key: 'wallet', icon: '📱', title: 'Digital Wallet',     sub: 'Vodafone Cash • Orange Money' },
            { key: 'cod',    icon: '🚚', title: 'Cash on Delivery',   sub: 'Pay when you receive' }
          ].map(m => (
            <div className="col-md-4 mb-3" key={m.key}>
              <div
                className={`card p-3 text-center ${paymentMethod === m.key ? 'border-success border-3 shadow' : 'border'}`}
                onClick={() => setPaymentMethod(m.key)}
                style={{ cursor: 'pointer' }}
              >
                <h3>{m.icon}</h3>
                <h5>{m.title}</h5>
                <p className="text-muted small">{m.sub}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4">
          {paymentMethod === 'card' && (
            <div className="card p-4 bg-light">
              <div className="mb-3">
                <label className="form-label fw-bold">Card Number</label>
                <input type="text" className="form-control" placeholder="1234 5678 9012 3456"
                  value={cardNumber} onChange={e => setCardNumber(formatCardNumber(e.target.value))} maxLength="19" />
              </div>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-bold">Expiry Date</label>
                  <input type="text" className="form-control" placeholder="MM/YY"
                    value={expiryDate} onChange={e => setExpiryDate(e.target.value)} maxLength="5" />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-bold">CVV</label>
                  <input type="password" className="form-control" placeholder="123"
                    value={cvv} onChange={e => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))} />
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label fw-bold">Cardholder Name</label>
                <input type="text" className="form-control" placeholder="John Doe"
                  value={cardName} onChange={e => setCardName(e.target.value)} />
              </div>
            </div>
          )}

          {paymentMethod === 'wallet' && (
            <div className="card p-4 bg-light">
              <div className="mb-3">
                <label className="form-label fw-bold">Mobile Number</label>
                <input type="tel" className="form-control" placeholder="01XXXXXXXXX"
                  value={walletPhone} onChange={e => setWalletPhone(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label fw-bold">Select Provider</label>
                <select className="form-select" value={walletProvider} onChange={e => setWalletProvider(e.target.value)}>
                  <option>Vodafone Cash</option>
                  <option>Orange Money</option>
                  <option>Etisalat Cash</option>
                </select>
              </div>
            </div>
          )}

          {paymentMethod === 'cod' && (
            <div className="card p-4 bg-light text-center">
              <h5>🚚 Cash on Delivery</h5>
              <p>You will pay when your order arrives</p>
              <div className="alert alert-info mt-3">
                <strong>No additional fees • 30-45 min delivery</strong>
              </div>
            </div>
          )}
        </div>

        <div className="d-flex gap-3 mt-4">
          <button className="btn btn-success flex-grow-1 py-2" onClick={handleSubmit} disabled={processing}>
            {processing
              ? <span><span className="spinner-border spinner-border-sm me-2"></span>Processing...</span>
              : `Pay ${product?.price} 💳`}
          </button>
          <button className="btn btn-outline-secondary px-4" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default PaymentModal;