import React from 'react';

const offers = [
  {
    id: 1,
    name: "Burger Offer",
    description: "Delicious burger with fries",
    image: "/food/burger.jpg",
    oldPrice: "110 EG",
    price: "60 EG",
    left: 3
  },
  {
    id: 2,
    name: "Nagets Offer",
    description: "Delicious Nagets with Sauce",
    image: "/food/chicken.jpg",
    oldPrice: "170 EG",
    price: "80 EG",
    left: 1
  },
  {
    id: 3,
    name: "Pizza Offer",
    description: "Delicious Pizza with Halbeno",
    image: "/food/pizza.jpg",
    oldPrice: "120 EG",
    price: "70 EG",
    left: 4
  }
];

function FlashOffers({ onDonateClick, onBuyClick, onAddToCart }) {  // ← أضف onAddToCart
  return (
    <section className="container my-5">
      <h2 className="fw-bold mb-4">⚡ Flash Offers</h2>
      <div className="row g-4">
        {offers.map((offer) => (
          <div className="col-md-4" key={offer.id}>
            <div className="card h-100 shadow-sm">
              <img src={offer.image} className="card-img-top" alt={offer.name} style={{ height: "200px", objectFit: "cover" }} />
              <div className="card-body">
                <span className="badge bg-danger mb-2">Only {offer.left} left</span>
                <h5 className="card-title">{offer.name}</h5>
                <p className="card-text text-muted">{offer.description}</p>
                <p>
                  <span className="text-muted text-decoration-line-through">{offer.oldPrice}</span>
                  <span className="fw-bold text-danger fs-5 ms-2">{offer.price}</span>
                </p>
                
                {/* 3 أزرار: Add to Cart, Buy Now, Donate */}
                <div className="d-flex flex-column gap-2">
                  {/* Add to Cart */}
                  <button 
                    className="btn btn-outline-primary w-100" 
                    onClick={() => onAddToCart(offer)}
                  >
                    🛒 Add to Cart
                  </button>
                  {/* Buy Now */}
                  <button 
                    className="btn btn-primary w-100" 
                    onClick={() => onBuyClick(offer)}
                  >
                    💳 Buy Now
                  </button>
                  {/* Donate */}
                  <button 
                    className="btn btn-success w-100" 
                    onClick={() => onDonateClick(offer)}
                  >
                    💚 Donate
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <hr />
    </section>
  );
}

export default FlashOffers;