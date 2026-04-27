import React, { useState, useEffect } from 'react';

const partnerData = {
  pasta: {
    name: "Pasta Cup",
    rating: 4.0,
    posterImage: "/restaurants/pasta2poster.jpg",
    products: [
      { id: 1, name: "Chicken Alfredo Pasta", img: "/restaurants/pasta1.jpg", price: "75 EG", old: "120" },
      { id: 2, name: "Creamy Mushroom Pasta", img: "/restaurants/pasta2.jpg", price: "80 EG", old: "130" },
      { id: 3, name: "Spicy Red Sauce Pasta", img: "/restaurants/pasta3.jpg", price: "65 EG", old: "110" },
      { id: 4, name: "Cheesy Pasta Mix", img: "/restaurants/pasta4.png", price: "90 EG", old: "140" }
    ]
  },
  Freka: {
    name: "Freka",
    rating: 4.0,
    posterImage: "/restaurants/sandwichposter.jpg",
    products: [
      { id: 5, name: "Chicken Shawarma Wrap", img: "/restaurants/shawrma.jpg", price: "50 EG", old: "80" },
      { id: 6, name: "Beef Shawarma Sandwich", img: "/restaurants/sandwich.jpg", price: "60 EG", old: "95" },
      { id: 7, name: "Spicy Shawarma Roll", img: "/restaurants/sharwma2.jpg", price: "70 EG", old: "110" }
    ]
  },
  pizza: {
    name: "Pizza Hut",
    rating: 4.0,
    posterImage: "/restaurants/pizzaposter.jpg",
    products: [
      { id: 8, name: "Margherita Pizza", img: "/restaurants/pizza1.jpg", price: "85 EG", old: "130" },
      { id: 9, name: "Chicken Ranch Pizza", img: "/restaurants/pizza2.jpg", price: "95 EG", old: "150" },
      { id: 10, name: "Pepperoni Pizza", img: "/restaurants/pizza3.jpg", price: "110 EG", old: "170" },
      { id: 11, name: "Veggie Supreme Pizza", img: "/restaurants/pizza4.jpg", price: "80 EG", old: "125" }
    ]
  }
};

function PartnerPage({ partnerName, onDonateClick, onBuyClick, onAddToCart }) {  // ← أضف onAddToCart
  const [timeLeft, setTimeLeft] = useState(7200);
  const [currentPartner, setCurrentPartner] = useState(partnerName);
  const partner = partnerData[currentPartner];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, [currentPartner]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSwitchPartner = (newPartnerName) => {
    setCurrentPartner(newPartnerName);
    setTimeLeft(7200);
  };

  if (!partner) {
    return (
      <div className="container text-center mt-5">
        <h1>Partner not found</h1>
        <button className="btn btn-primary" onClick={() => window.history.back()}>Go Back</button>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <div className="container p-3">
        <div 
          className="hero-box text-white d-flex flex-column justify-content-end p-4"
          style={{
            height: "400px",
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius: "15px",
            backgroundImage: `url(${partner.posterImage})`
          }}
        >
          <h1 style={{ fontSize: "48px", fontWeight: "800" }}>{partner.name}</h1>
          <div className="mb-2" style={{ fontSize: "20px" }}>⭐⭐⭐⭐☆ ({partner.rating})</div>
          <div className="bg-dark bg-opacity-75 p-2 rounded d-inline-block" style={{ width: "fit-content" }}>
            ⏳ Offer ends in {formatTime(timeLeft)}
          </div>
        </div>
      </div>

      {/* Products Section */}
      <section className="container my-5">
        <h2 className="fw-bold mb-4">🍕 Available Offers</h2>
        <div className="row g-4">
          {partner.products.map((product, idx) => (
            <div className="col-md-3 col-lg-3" key={idx}>
              <div className="card h-100 shadow-sm">
                <img src={product.img} className="card-img-top" alt={product.name} style={{ height: "180px", objectFit: "cover" }} />
                <div className="card-body">
                  <span className="badge bg-danger mb-2">Limited Offer</span>
                  <h5 className="card-title">{product.name}</h5>
                  <p className="card-text text-muted">Delicious {partner.name}</p>
                  <p>
                    <span className="text-muted text-decoration-line-through">{product.old} EG</span>
                    <span className="fw-bold text-danger fs-5 ms-2">{product.price}</span>
                  </p>
                  
                  {/* 3 أزرار: Add to Cart, Buy Now, Donate */}
                  <div className="d-flex flex-column gap-2">
                    {/* Add to Cart */}
                    <button 
                      className="btn btn-outline-primary w-100" 
                      onClick={() => onAddToCart(product)}
                    >
                      🛒 Add to Cart
                    </button>
                    {/* Buy Now */}
                    <button 
                      className="btn btn-primary w-100" 
                      onClick={() => onBuyClick(product)}
                    >
                      💳 Buy Now
                    </button>
                    {/* Donate */}
                    <button 
                      className="btn btn-success w-100" 
                      onClick={() => onDonateClick(product)}
                    >
                      💚 Donate
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Other Partners Section */}
      <section className="container my-5">
        <h2 className="fw-bold mb-4 text-center">🤝 Other Partners</h2>
        <div className="row g-4">
          {Object.keys(partnerData)
            .filter(key => key !== currentPartner)
            .map(key => (
              <div className="col-md-4" key={key}>
                <div className="card h-100 shadow-sm" style={{ cursor: 'pointer' }}>
                  <img 
                    src={partnerData[key].products[0]?.img} 
                    className="card-img-top" 
                    alt={partnerData[key].name}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <div className="card-body text-center">
                    <h3 className="card-title">{partnerData[key].name}</h3>
                    <p className="card-text text-muted">Delicious food, great prices</p>
                    <button 
                      className="btn btn-success px-4"
                      onClick={() => handleSwitchPartner(key)}
                    >
                      🍽️ Save Food
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Back Button */}
      <div className="text-center my-4">
        <button className="btn btn-outline-primary px-4 py-2 rounded-pill" onClick={() => window.history.back()}>
          ← Back to Home
        </button>
      </div>
    </>
  );
}

export default PartnerPage;