import React, { useState } from 'react';
import { createDonationAPI } from '../services/api';

const charities = [
  { id: 1, name: "Food Bank",        icon: "🍞", description: "Providing meals for families in need" },
  { id: 2, name: "Hope Foundation",  icon: "🌱", description: "Helping children & communities" },
  { id: 3, name: "Zero Hunger",      icon: "🌍", description: "Fighting food waste worldwide" }
];

function DonationModal({ product, onClose }) {
  const [selectedCharity, setSelectedCharity] = useState(null);
  const [tracking, setTracking] = useState(false);
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);

  const steps = [
    "Preparing your donation...",
    "Picked up by courier...",
    "On the way to charity...",
    "Delivered! 🎉 Thank you!"
  ];

  // استخرج الرقم من السعر
  const getPriceValue = () => {
    if (!product?.price) return 0;
    return parseFloat(String(product.price).replace(/[^0-9.]/g, '')) || 0;
  };

  const handleConfirm = async () => {
    if (!selectedCharity) return alert("❌ Please select a charity first!");
    if (!localStorage.getItem('token')) return alert('❌ Please login first to donate');

    try {
      await createDonationAPI(
        product?.name || 'Food item',
        getPriceValue(),
        selectedCharity
      );
    } catch (err) {
      console.error('Donation save error:', err);
    }

    // شغل الـ tracking animation
    setTracking(true);
    let p = 0;
    const interval = setInterval(() => {
      p += 25;
      setProgress(p);
      setStep(prev => prev + 1);
      if (p >= 100) clearInterval(interval);
    }, 1500);
  };

  return (
    <div className="container my-5">
      <div className="card shadow-lg border-0 rounded-4 p-4">
        <h2 className="text-center mb-3">💚 Donate to Charity</h2>
        <p className="text-center text-muted">
          You are donating: <strong>{product?.name || "Food item"}</strong> for <strong>{product?.price || "Free"}</strong>
        </p>

        {!tracking ? (
          <>
            <div className="row mt-4">
              {charities.map(c => (
                <div className="col-md-4 mb-3" key={c.id}>
                  <div
                    className={`card p-3 text-center ${selectedCharity === c.name ? 'border-success border-3 shadow' : 'border'}`}
                    onClick={() => setSelectedCharity(c.name)}
                    style={{ cursor: 'pointer' }}
                  >
                    <h3 className="fs-1">{c.icon}</h3>
                    <h4>{c.name}</h4>
                    <p className="text-muted small">{c.description}</p>
                    {selectedCharity === c.name && (
                      <span className="badge bg-success mt-2">Selected ✓</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-4">
              <button className="btn btn-success px-5 py-2 rounded-pill me-3" onClick={handleConfirm}>
                Confirm Donation 💝
              </button>
              <button className="btn btn-outline-secondary px-4 py-2 rounded-pill" onClick={onClose}>
                Cancel
              </button>
            </div>
          </>
        ) : (
          <div className="mt-4">
            <div className="card bg-light p-4 text-center">
              <h4 className="mb-3">🚚 Donation Tracking</h4>
              <div className="progress mb-3" style={{ height: '12px' }}>
                <div
                  className="progress-bar bg-success progress-bar-striped progress-bar-animated"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p className="fw-bold fs-5">{steps[Math.min(step, steps.length - 1)]}</p>
              {progress >= 100 && (
                <button className="btn btn-primary mt-3" onClick={onClose}>Close</button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DonationModal;