import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Impact from '../components/Impact';
import FlashOffers from '../components/FlashOffers';
import Partners from '../components/Partners';
import CTA from '../components/CTA';
import Footer from '../components/Footer';
import PartnerPage from '../components/PartnerPage';
import DonationModal from '../components/DonationModal';
import PaymentModal from '../components/PaymentModal';
import CartModal from '../components/CartModal';  // أضف هذا
import { useCart } from '../context/CartContext';  // أضف هذا

function HomePage({ user, onLogout, onNavigate }) {
  const [showPartnerPage, setShowPartnerPage] = useState(null);
  const [showDonation, setShowDonation] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [selectedProductForPayment, setSelectedProductForPayment] = useState(null);
  const [showCart, setShowCart] = useState(false);  // أضف هذا
  
  const { addToCart } = useCart();  // أضف هذا

  const handlePartnerClick = (partnerName) => {
    setShowPartnerPage(partnerName);
  };

  const handleBackToHome = () => {
    setShowPartnerPage(null);
    setShowDonation(false);
    setShowPayment(false);
    setShowCart(false);
  };

  const handleDonateClick = (product) => {
    setSelectedProduct(product);
    setShowDonation(true);
  };

  const handleBuyClick = (product) => {
    setSelectedProductForPayment(product);
    setShowPayment(true);
  };

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handlePaymentSuccess = () => {
    setShowPayment(false);
    alert(`🎉 Thank you for your purchase! Your order is being prepared.`);
  };

  const handleCheckoutFromCart = () => {
    setShowCart(false);
    // يمكن إضافة منطق الدفع من السلة
    alert('Proceeding to checkout with all cart items');
  };

  if (showCart) {
    return (
      <>
        <Navbar user={user} onLogout={onLogout} onNavigate={onNavigate} onBack={handleBackToHome} showBack={true} onCartClick={() => setShowCart(false)} />
        <CartModal onClose={handleBackToHome} onCheckout={handleCheckoutFromCart} />
        <Footer />
      </>
    );
  }

  if (showDonation) {
    return (
      <>
        <Navbar user={user} onLogout={onLogout} onNavigate={onNavigate} onBack={handleBackToHome} showBack={true} onCartClick={() => setShowCart(true)} />
        <DonationModal product={selectedProduct} onClose={handleBackToHome} />
        <Footer />
      </>
    );
  }

  if (showPartnerPage) {
    return (
      <>
        <Navbar user={user} onLogout={onLogout} onNavigate={onNavigate} onBack={handleBackToHome} showBack={true} onCartClick={() => setShowCart(true)} />
        <PartnerPage 
          partnerName={showPartnerPage} 
          onDonateClick={handleDonateClick} 
          onBuyClick={handleBuyClick}
          onAddToCart={handleAddToCart}  // أضف هذا
        />
        <Footer />
      </>
    );
  }

  if (showPayment) {
    return (
      <>
        <Navbar user={user} onLogout={onLogout} onNavigate={onNavigate} onBack={handleBackToHome} showBack={true} onCartClick={() => setShowCart(true)} />
        <PaymentModal 
          product={selectedProductForPayment}
          onClose={handleBackToHome}
          onSuccess={handlePaymentSuccess}
        />
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar user={user} onLogout={onLogout} onNavigate={onNavigate} onCartClick={() => setShowCart(true)} />
      <Hero />
      <Impact />
      <FlashOffers 
        onDonateClick={handleDonateClick} 
        onBuyClick={handleBuyClick}
        onAddToCart={handleAddToCart}  // أضف هذا
      />
      <Partners onPartnerClick={handlePartnerClick} />
      <CTA />
      <Footer />
    </>
  );
}

export default HomePage;