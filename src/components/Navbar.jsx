import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

function Navbar({ user, onLogout, onNavigate, onBack, showBack, onCartClick }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();

  const handleNavigate = (page) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className="navbar navbar-expand-lg sticky-top px-3"
      style={{ backgroundColor: '#28688b' }}
    >
      <div className="container-fluid">

        {/* Logo */}
        <div
          className="navbar-brand fw-bold text-white"
          style={{ cursor: 'pointer' }}
          onClick={() => handleNavigate('home')}
        >
          🍽️ Smart Food
        </div>

        {/* Hamburger */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{ backgroundColor: 'white', border: 'none' }}
        >
          ☰
        </button>

        {/* Menu */}
        <div className={`${isMobileMenuOpen ? 'show' : ''} collapse navbar-collapse`}>

          {/* Links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 text-center text-lg-start">

            <li className="nav-item">
              <button
                className="nav-link text-white bg-transparent border-0 w-100 text-lg-start"
                onClick={() => handleNavigate('home')}
              >
                Marketplace
              </button>
            </li>

            <li className="nav-item">
              <button className="nav-link text-white bg-transparent border-0 w-100 text-lg-start">
                Impact
              </button>
            </li>

            <li className="nav-item">
              <button className="nav-link text-white bg-transparent border-0 w-100 text-lg-start">
                Recipes
              </button>
            </li>

            <li className="nav-item">
              <button className="nav-link text-white bg-transparent border-0 w-100 text-lg-start">
                Community
              </button>
            </li>

          </ul>

          {/* Right Side */}
          <div className="d-flex flex-column flex-lg-row align-items-center gap-3 mt-3 mt-lg-0">

            {/* Cart */}
            <div
              className="position-relative"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                onCartClick();
                setIsMobileMenuOpen(false);
              }}
            >
              <span style={{ fontSize: '26px' }}>🛒</span>

              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cartCount}
                </span>
              )}
            </div>

            {/* Back */}
            {showBack && onBack && (
              <button
                className="btn btn-outline-light rounded-pill w-100 w-lg-auto"
                onClick={() => {
                  onBack();
                  setIsMobileMenuOpen(false);
                }}
              >
                ← Back
              </button>
            )}

            {/* User */}
            {user ? (
              <div className="d-flex flex-column flex-lg-row align-items-center gap-2 text-center">

                <img
                  src={`https://ui-avatars.com/api/?background=28688b&color=fff&name=${user.name}`}
                  alt="User"
                  className="rounded-circle"
                  style={{ width: '38px', height: '38px' }}
                />

                <span className="text-white fw-bold">{user.name}</span>

                <button
                  className="btn btn-danger rounded-pill px-3"
                  onClick={() => {
                    onLogout();
                    setIsMobileMenuOpen(false);
                  }}
                >
                  Logout
                </button>

              </div>
            ) : (
              <div className="d-flex flex-column flex-lg-row gap-2 w-100">

                <button
                  className="btn btn-outline-light rounded-pill w-50"
                  onClick={() => handleNavigate('login')}
                >
                  🔐 Login
                </button>

                <button
                  className="btn btn-light rounded-pill w-50"
                  onClick={() => handleNavigate('register')}
                >
                  📝 Register
                </button>

              </div>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;