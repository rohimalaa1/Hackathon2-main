import React, { useState } from 'react';
import HomePage from './pages/HomePage';
import Login from './components/Login';
import Register from './components/Register';
import { CartProvider } from './context/CartContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage('home');
  };

  const handleRegister = (userData) => {
    setUser(userData);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
  };

  return (
    <CartProvider>
      <div className="App">
        {currentPage === 'home' && (
          <HomePage 
            user={user} 
            onLogout={handleLogout}
            onNavigate={setCurrentPage}
          />
        )}
        {currentPage === 'login' && (
          <Login 
            onLogin={handleLogin} 
            onNavigate={setCurrentPage}
          />
        )}
        {currentPage === 'register' && (
          <Register 
            onRegister={handleRegister} 
            onNavigate={setCurrentPage}
          />
        )}
      </div>
    </CartProvider>
  );
}

export default App;