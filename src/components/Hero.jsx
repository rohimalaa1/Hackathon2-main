import React, { useState } from 'react';

function Hero() {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = () => {
    console.log('Searching for:', searchTerm);
  };

  return (
    <section className="hero text-center text-white d-flex align-items-center">
      <div className="container d-flex flex-column justify-content-center align-items-center">
        <h1 className="display-4 fw-bold mb-4">
          Feed the Soul,<br />Save the Bowl.
        </h1>
        <br />
        <h3>
          It helps reduce food waste while making quality food more affordable and accessible.
          By combining sustainability with smart technology.
        </h3>
        <br />
        <div className="search-box d-flex align-items-center w-50">
          <input
            type="text"
            className="form-control border-0 bg-transparent text-white"
            placeholder="Find nearby surplus feasts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button className="btn btn-warning rounded-pill px-4" onClick={handleSearch}>
            Explore
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;