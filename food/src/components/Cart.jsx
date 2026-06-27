import React, { useState } from 'react';
import { ShoppingBag, MapPin, CreditCard, Trash2, ArrowRight } from 'lucide-react';

function Cart({ cart, onAddToCart, onRemoveFromCart, onClearCart, onPlaceOrder, onBackToShop }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    paymentMethod: 'UPI'
  });
  
  const [errors, setErrors] = useState({});

  // Subtotal calculation
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  // Delivery Fee: Free above 500, else 40
  const deliveryFee = subtotal === 0 ? 0 : (subtotal >= 500 ? 0 : 40);
  
  // Taxes: 5% GST + 10 rupees platform/handling fee
  const gstCharges = subtotal === 0 ? 0 : Math.round((subtotal * 0.05) + 10);
  
  // Grand total
  const grandTotal = subtotal + deliveryFee + gstCharges;

  // Handle text input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Form Validation
  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full Name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone Number is required';
    } else if (!/^\d{10}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    if (!formData.address.trim()) newErrors.address = 'Delivery Address is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Checkout submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onPlaceOrder({
        ...formData,
        amount: grandTotal,
        itemsCount: cart.reduce((sum, item) => sum + item.quantity, 0)
      });
    }
  };

  if (cart.length === 0) {
    return (
      <div className="cart-empty-view animate-fade-in">
        <div className="empty-cart-graphic">
          <ShoppingBag size={80} className="empty-cart-icon" />
        </div>
        <h2>Your Cart is Empty</h2>
        <p>Good food is always cooking! Go ahead, order some yummy items from the menu.</p>
        <button className="primary-action-btn" onClick={onBackToShop}>
          Browse Restaurants
        </button>
      </div>
    );
  }

  return (
    <div className="cart-page-layout animate-fade-in">
      <div className="cart-left-section">
        {/* Cart items list */}
        <div className="cart-items-panel">
          <div className="panel-header">
            <h2>Items in Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})</h2>
            <button className="clear-cart-btn" onClick={onClearCart}>
              <Trash2 size={16} />
              Clear Cart
            </button>
          </div>
          
          <div className="cart-items-list">
            {cart.map((item) => (
              <div key={item.id} className="cart-item-row">
                <div className="cart-item-info">
                  <div className={`food-indicator ${item.isVeg ? 'veg' : 'non-veg'}`}>
                    <div className="indicator-inner-dot" />
                  </div>
                  <div>
                    <h3 className="cart-item-name">{item.name}</h3>
                    <p className="cart-item-restaurant">From: {item.restaurantName}</p>
                  </div>
                </div>
                
                <div className="cart-item-controls">
                  <div className="qty-control-panel small-qty">
                    <button onClick={() => onRemoveFromCart(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => onAddToCart(item, item.restaurantName)}>+</button>
                  </div>
                  <div className="cart-item-price">
                    ₹{item.price * item.quantity}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Details Form */}
        <div className="checkout-details-panel">
          <div className="panel-header">
            <h2>
              <MapPin size={20} className="panel-icon" />
              Delivery Address & Details
            </h2>
          </div>
          
          <form id="checkout-form" onSubmit={handleSubmit} className="checkout-form">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your name"
                className={errors.name ? 'input-error' : ''}
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="10-digit mobile number"
                className={errors.phone ? 'input-error' : ''}
              />
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="address">Full Delivery Address</label>
              <textarea
                id="address"
                name="address"
                rows="3"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="House/Flat number, Street name, Landmark, Pin code"
                className={errors.address ? 'input-error' : ''}
              />
              {errors.address && <span className="error-text">{errors.address}</span>}
            </div>

            <div className="payment-select-section">
              <h3>
                <CreditCard size={18} className="panel-icon" />
                Select Payment Mode
              </h3>
              <div className="payment-options">
                {['UPI', 'Card', 'COD'].map((method) => (
                  <label 
                    key={method} 
                    className={`payment-label ${formData.paymentMethod === method ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={formData.paymentMethod === method}
                      onChange={handleInputChange}
                    />
                    <span>{method === 'COD' ? 'Cash on Delivery' : method === 'UPI' ? 'UPI / GPay' : 'Credit / Debit Card'}</span>
                  </label>
                ))}
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Bill summary side panel */}
      <div className="cart-right-section">
        <div className="bill-summary-panel">
          <h2>Bill Details</h2>
          
          <div className="bill-row">
            <span>Items Total</span>
            <span>₹{subtotal}</span>
          </div>
          
          <div className="bill-row">
            <span>Delivery Fee</span>
            <span>{deliveryFee === 0 ? <span className="free-text">FREE</span> : `₹${deliveryFee}`}</span>
          </div>
          
          <div className="bill-row">
            <span>GST & Platform Charges</span>
            <span>₹{gstCharges}</span>
          </div>
          
          <div className="bill-divider" />
          
          <div className="bill-row grand-total-row">
            <span>To Pay</span>
            <span>₹{grandTotal}</span>
          </div>

          {deliveryFee > 0 && (
            <div className="free-delivery-nudge">
              Add items worth <strong>₹{500 - subtotal}</strong> more to get <strong>FREE delivery!</strong>
            </div>
          )}

          <button 
            type="submit" 
            form="checkout-form" 
            className="place-order-btn"
          >
            <span>Confirm Order • ₹{grandTotal}</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
