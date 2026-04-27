import React from 'react';

function Impact() {
  const stats = [
    { number: "1,240", label: "Meals Saved", color: "success" },
    { number: "$4,500", label: "Value Rescued", color: "warning" },
    { number: "450", label: "Meals Donated", color: "success" }
  ];

  return (
    <>
      <br />
      <br />
      <hr />
      <h2 className="fw-bold mb-4 text-center">Community Impact</h2>
      <section className="container my-5">
        <div className="row text-center">
          {stats.map((stat, index) => (
            <div className="col-md-4" key={index}>
              <h1 className={`fw-bold text-${stat.color}`}>{stat.number}</h1>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
      <hr />
    </>
  );
}

export default Impact;