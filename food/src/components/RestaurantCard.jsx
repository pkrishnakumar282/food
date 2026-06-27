import React from 'react';
import { Star } from 'lucide-react';

function RestaurantCard({ restaurant, onClick }) {
  // Extract numerical rating for conditional styling if needed
  const ratingNum = parseFloat(restaurant.rating);

  return (
    <article className="restaurant-card" onClick={onClick} style={{ cursor: 'pointer' }}>
      <div className="restaurant-image-wrap">
        <img className="restaurant-image" src={restaurant.image} alt={restaurant.name} loading="lazy" />
        <div className="restaurant-overlay-badge">{restaurant.time}</div>
      </div>
      <div className="restaurant-info">
        <h3>{restaurant.name}</h3>
        <p className="cuisines">{restaurant.cuisines}</p>
        
        <div className="meta-row">
          <span className={`rating-pill ${ratingNum >= 4.3 ? 'rating-high' : 'rating-mid'}`}>
            <Star size={14} fill="currentColor" style={{ marginRight: '4px' }} />
            {restaurant.rating.replace(' Rating', '')}
          </span>
          <span className="cost-tag">{restaurant.cost}</span>
        </div>
      </div>
    </article>
  );
}

export default RestaurantCard;
