import React from 'react';

const partners = [
  {
    id: 1,
    name: "Freka",
    description: "Delicious Shawrma",
    image: "/partener/kofta.jpg",
    pageKey: "Freka"
  },
  {
    id: 2,
    name: "pasta cup",
    description: "Delicious pasta",
    image: "/partener/pasta.jpg",
    pageKey: "pasta"
  },
  {
    id: 3,
    name: "pizza hut",
    description: "Delicious pizza",
    image: "/partener/pizza.jpg",
    pageKey: "pizza"
  }
];

function Partners({ onPartnerClick }) {
  return (
    <section className="container my-5">
      <h2 className="fw-bold mb-4 text-center">Our Partners</h2>
      <div className="row g-4">
        {partners.map((partner) => (
          <div className="col-md-4" key={partner.id}>
            <div className="card h-100">
              <img src={partner.image} className="card-img-top" alt={partner.name} />
              <div className="card-body">
                <div className="text-center">
                  <h3 className="card-title">{partner.name}</h3>
                  <p className="card-text text-muted">{partner.description}</p>
                </div>
                <br />
                <div className="d-flex justify-content-center align-items-center">
                  <button 
                    className="btn btn-success w-50"
                    onClick={() => onPartnerClick(partner.pageKey)}
                  >
                    Save Food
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

export default Partners;