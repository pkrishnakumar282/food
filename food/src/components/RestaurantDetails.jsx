import React, { useState, useMemo } from 'react';
import { ArrowLeft, Star, Clock, Search, ShieldCheck } from 'lucide-react';
import { generateMenu } from '../utils/menuData';

function RestaurantDetails({ restaurant, cart, onAddToCart, onRemoveFromCart, onBack }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [vegFilter, setVegFilter] = useState('all'); // 'all' | 'veg' | 'non-veg'

  // Generate menu items based on restaurant cuisines
  const menuItems = useMemo(() => {
    return generateMenu(restaurant.name, restaurant.cuisines);
  }, [restaurant.name, restaurant.cuisines]);

  // Filter menu items by search query and Veg/Non-Veg filters
  const filteredMenuItems = useMemo(() => {
    return menuItems.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesVeg = vegFilter === 'all' ||
                         (vegFilter === 'veg' && item.isVeg) ||
                         (vegFilter === 'non-veg' && !item.isVeg);
      
      return matchesSearch && matchesVeg;
    });
  }, [menuItems, searchQuery, vegFilter]);

  // Helper to find item quantity in cart
  const getItemQuantity = (itemId) => {
    const cartItem = cart.find(item => item.id === itemId);
    return cartItem ? cartItem.quantity : 0;
  };

  return (
    <div className="restaurant-details-view animate-fade-in">
      {/* Back navigation */}
      <button className="back-btn" onClick={onBack}>
        <ArrowLeft size={16} />
        <span>Back to Restaurants</span>
      </button>

      {/* Restaurant Header */}
      <div className="details-header-card">
        <div className="details-header-info">
          <h1>{restaurant.name}</h1>
          <p className="cuisines-list">{restaurant.cuisines}</p>
          <div className="meta-stats-row">
            <span className="stat-item rating">
              <Star size={16} fill="currentColor" />
              <span>{restaurant.rating.replace(' Rating', '')}</span>
            </span>
            <span className="stat-separator">•</span>
            <span className="stat-item delivery-time">
              <Clock size={16} />
              <span>{restaurant.time}</span>
            </span>
            <span className="stat-separator">•</span>
            <span className="stat-item price-for-two">
              <span>{restaurant.cost}</span>
            </span>
          </div>
          <div className="trust-badge">
            <ShieldCheck size={16} className="trust-icon" />
            <span>100% Safe & Hygienic Delivery Practices</span>
          </div>
        </div>
        <div className="details-header-image-wrap">
          <img src={restaurant.image} alt={restaurant.name} />
        </div>
      </div>

      {/* Menu controls (Search and Veg Toggle) */}
      <div className="menu-controls-row">
        <div className="menu-search-wrapper">
          <Search size={18} className="search-icon-inside" />
          <input
            type="text"
            placeholder="Search for dishes in menu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="menu-search-input"
          />
        </div>
        
        <div className="veg-filter-group">
          <button
            className={`filter-tab ${vegFilter === 'all' ? 'active' : ''}`}
            onClick={() => setVegFilter('all')}
          >
            All
          </button>
          <button
            className={`filter-tab veg ${vegFilter === 'veg' ? 'active' : ''}`}
            onClick={() => setVegFilter('veg')}
          >
            <span className="dot veg-dot" /> Veg Only
          </button>
          <button
            className={`filter-tab non-veg ${vegFilter === 'non-veg' ? 'active' : ''}`}
            onClick={() => setVegFilter('non-veg')}
          >
            <span className="dot nonveg-dot" /> Non-Veg
          </button>
        </div>
      </div>

      <div className="menu-items-count">
        Showing {filteredMenuItems.length} dishes
      </div>

      {/* Menu Dishes List */}
      <div className="dishes-list">
        {filteredMenuItems.map(dish => {
          const qty = getItemQuantity(dish.id);
          
          return (
            <div key={dish.id} className="dish-card">
              <div className="dish-details">
                {/* Veg/Non-Veg food icon */}
                <div className={`food-indicator ${dish.isVeg ? 'veg' : 'non-veg'}`} title={dish.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}>
                  <div className="indicator-inner-dot" />
                </div>
                
                <h3 className="dish-name">{dish.name}</h3>
                
                {dish.tag && (
                  <span className="dish-tag-badge">{dish.tag}</span>
                )}
                
                <p className="dish-price">₹{dish.price}</p>
                <p className="dish-description">{dish.description}</p>
              </div>
              
              <div className="dish-interactive-wrap">
                <div className="dish-image-container">
                  <img src={dish.image} alt={dish.name} loading="lazy" />
                  
                  {/* Quantity selector or Add Button */}
                  <div className="quantity-controller-container">
                    {qty === 0 ? (
                      <button 
                        className="add-dish-btn" 
                        onClick={() => onAddToCart(dish, restaurant.name)}
                      >
                        ADD
                      </button>
                    ) : (
                      <div className="qty-control-panel">
                        <button onClick={() => onRemoveFromCart(dish.id)}>-</button>
                        <span>{qty}</span>
                        <button onClick={() => onAddToCart(dish, restaurant.name)}>+</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {filteredMenuItems.length === 0 && (
          <div className="empty-menu-state">
            <p>No dishes found matching your criteria. Try adjusting your search query or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default RestaurantDetails;
