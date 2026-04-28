import React from 'react';
import { useCart } from '../context/CartContext';

function CartModal({ onClose, onCheckout }) {
  const { cartItems, cartTotal, removeFromCart, updateQuantity, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="container my-5">
        <div className="card shadow-lg border-0 rounded-4 p-5 text-center">
          <h2>🛒 Your Cart is Empty</h2>
          <p className="text-muted">Add some delicious items to get started!</p>
          <button className="btn btn-primary px-4" onClick={onClose}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-header bg-primary text-white p-3 rounded-top-4">
          <h3 className="mb-0">🛒 Your Cart ({cartItems.length} items)</h3>
        </div>
        
        <div className="card-body p-4">
          {cartItems.map((item) => (
            <div key={item.id} className="row mb-3 pb-3 border-bottom align-items-center">
              {/* صورة المنتج */}
              <div className="col-3 col-md-2">
                <img 
                  src={item.img || '/food/placeholder.jpg'} 
                  alt={item.name} 
                  className="img-fluid rounded"
                  style={{ 
                    width: '80px', 
                    height: '80px', 
                    objectFit: 'cover',
                    borderRadius: '10px'
                  }}
                  onError={(e) => {
                   e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="%23f0f0f0"/><text x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-size="12" fill="%23999">🍔</text></svg>';
                  }}
                />
              </div>
              
              {/* اسم المنتج والسعر */}
              <div className="col-5 col-md-4">
                <h5 className="mb-1">{item.name}</h5>
                <p className="text-muted mb-0">{item.price}</p>
              </div>
              
              {/* أزرار التحكم في الكمية */}
              <div className="col-2 col-md-3">
                <div className="d-flex align-items-center gap-2">
                  <button 
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span className="fw-bold">{item.quantity}</span>
                  <button 
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              
              {/* السعر الإجمالي وزر الحذف */}
              <div className="col-2 col-md-3 text-end">
                <p className="fw-bold mb-1 text-success">{item.priceValue * item.quantity} EG</p>
                <button 
                  className="btn btn-link text-danger p-0 small"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          
          {/* المجموع الكلي والأزرار */}
          <div className="row mt-4 pt-3 border-top">
            <div className="col-md-6">
              <button className="btn btn-outline-danger" onClick={clearCart}>
                🗑️ Clear Cart
              </button>
            </div>
            <div className="col-md-6 text-end">
              <h4>Total: <span className="text-success">{cartTotal} EG</span></h4>
            </div>
          </div>
        </div>
        
        <div className="card-footer bg-light p-3 d-flex gap-3 rounded-bottom-4">
          <button className="btn btn-outline-primary flex-grow-1" onClick={onClose}>
            🛍️ Continue Shopping
          </button>
          <button className="btn btn-success flex-grow-1" onClick={onCheckout}>
            💳 Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartModal;