import React from 'react';
import { Search, ShoppingCart, HelpCircle, Home, Utensils } from 'lucide-react';

function Navbar({ currentView, setCurrentView, cartItemsCount, setActiveRestaurant, setActiveOrder }) {
  const handleNav = (view) => {
    setCurrentView(view);
    setActiveRestaurant(null); // Clear selected restaurant details
    setActiveOrder(null); // Clear order tracking when navigating away
    window.location.hash = view;
  };

  return (
    <header className="topbar">
      <div className="brand" onClick={() => handleNav('home')} style={{ cursor: 'pointer' }}>
        <div className="brand-mark" aria-hidden="true">
          <Utensils size={24} className="brand-icon" />
        </div>
        <span className="brand-name">Food Genie</span>
      </div>
      
      <nav className="nav-links" aria-label="Primary navigation">
        <button 
          className={`nav-btn ${currentView === 'home' ? 'active' : ''}`} 
          onClick={() => handleNav('home')}
        >
          <Home size={18} />
          <span>Home</span>
        </button>
        
        <button 
          className={`nav-btn ${currentView === 'search' ? 'active' : ''}`} 
          onClick={() => handleNav('search')}
        >
          <Search size={18} />
          <span>Search</span>
        </button>
        
        <button 
          className={`nav-btn ${currentView === 'help' ? 'active' : ''}`} 
          onClick={() => handleNav('help')}
        >
          <HelpCircle size={18} />
          <span>Help</span>
        </button>
        
        <button 
          className={`nav-btn cart-btn ${currentView === 'cart' ? 'active' : ''}`} 
          onClick={() => handleNav('cart')}
        >
          <div className="cart-icon-wrapper">
            <ShoppingCart size={18} />
            {cartItemsCount > 0 && (
              <span className="cart-badge">{cartItemsCount}</span>
            )}
          </div>
          <span>Cart</span>
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
