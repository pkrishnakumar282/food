import React, { useState, useEffect, useMemo } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import RestaurantCard from './components/RestaurantCard';
import RestaurantDetails from './components/RestaurantDetails';
import Cart from './components/Cart';
import OrderTracking from './components/OrderTracking';
import Help from './components/Help';
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

const featuredRestaurants = [
  {
    name: 'Chinese Wok',
    cuisines: 'Chinese, Asian, Tibetan, Desserts',
    cost: '₹250 for two',
    rating: '4.1 Rating',
    time: '32 mins',
    image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'BOX8 - Desi Meals',
    cuisines: 'North Indian, Biryani, Thalis, Home Food',
    cost: '₹250 for two',
    rating: '4.3 Rating',
    time: '28 mins',
    image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Bikanervala',
    cuisines: 'Sweets, North Indian, South Indian, Chinese',
    cost: '₹350 for two',
    rating: '4.3 Rating',
    time: '35 mins',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'White Hart Pizza',
    cuisines: 'Pizzas, Beverages, Snacks, Burgers',
    cost: '₹200 for two',
    rating: '4.3 Rating',
    time: '30 mins',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Chicago Pizza',
    cuisines: 'Fast Food, Pizzas, Beverages, Snacks',
    cost: '₹300 for two',
    rating: '4.0 Rating',
    time: '40 mins',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
  },
];

const deliveryRestaurants = [
  ...featuredRestaurants,
  {
    name: 'Bakingo',
    cuisines: 'Bakery, Desserts, Beverages, Snacks',
    cost: '₹300 for two',
    rating: '4.5 Rating',
    time: '25 mins',
    image: 'https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Khadak Singh Da Dhaba',
    cuisines: 'North Indian, Mughlai, Tandoor, Indian',
    cost: '₹300 for two',
    rating: '4.1 Rating',
    time: '38 mins',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Dhaba 99 Cafe & Kitchen',
    cuisines: 'Indian, Chinese, Italian, Continental',
    cost: '₹200 for two',
    rating: '4.3 Rating',
    time: '42 mins',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Hotel Krishna Sagar',
    cuisines: 'North Indian, South Indian',
    cost: '₹500 for two',
    rating: '4.4 Rating',
    time: '35 mins',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
  },
];

// Unique cuisines for filter buttons
const filterCuisines = ['All', 'North Indian', 'South Indian', 'Chinese', 'Pizzas', 'Burgers', 'Desserts', 'Biryani'];

const footerColumns = [
  {
    title: 'Company',
    items: ['About Us', 'Careers', 'Team', 'Food Genie Premium', 'Genie Instant', 'Genie Corporate'],
  },
  {
    title: 'Contact us',
    items: ['Help & Support', 'Partner with us', 'Ride with us', 'Store Locator'],
  },
  {
    title: 'Legal',
    items: ['Terms & Conditions', 'Cookie Policy', 'Privacy Policy', 'Investor Relations', 'Security'],
  },
  {
    title: 'We deliver to:',
    items: ['Bangalore', 'Gurgaon', 'Hyderabad', 'Delhi', 'Mumbai', 'Pune', 'Noida', 'Chennai'],
  },
];

function App() {
  // --- STATE ---
  const [currentView, setCurrentView] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    return ['home', 'search', 'cart', 'help', 'tracking'].includes(hash) ? hash : 'home';
  });
  
  const [activeRestaurant, setActiveRestaurant] = useState(null);
  const [activeOrder, setActiveOrder] = useState(null);
  
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('foodGenieCart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCuisine, setActiveCuisine] = useState('All');
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'rating' | 'time' | 'cost'

  // Sync cart to localStorage
  useEffect(() => {
    localStorage.setItem('foodGenieCart', JSON.stringify(cart));
  }, [cart]);

  // Support back/forward browser navigation using hashes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['home', 'search', 'cart', 'help', 'tracking'].includes(hash)) {
        setCurrentView(hash);
        if (hash !== 'tracking') {
          setActiveOrder(null);
        }
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Total count of items in cart
  const cartItemsCount = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  // --- CART HANDLERS ---
  const handleAddToCart = (dish, restaurantName) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === dish.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...dish, quantity: 1, restaurantName }];
      }
    });
  };

  const handleRemoveFromCart = (dishId) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === dishId);
      if (existingItem) {
        if (existingItem.quantity === 1) {
          return prevCart.filter((item) => item.id !== dishId);
        } else {
          return prevCart.map((item) =>
            item.id === dishId ? { ...item, quantity: item.quantity - 1 } : item
          );
        }
      }
      return prevCart;
    });
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handlePlaceOrder = (deliveryDetails) => {
    setActiveOrder(deliveryDetails);
    setCart([]); // Clear cart after placing order
    setCurrentView('tracking');
    window.location.hash = 'tracking';
  };

  // --- FILTERING & SORTING LOGIC ---
  const processedRestaurants = useMemo(() => {
    let list = [...deliveryRestaurants];

    // 1. Search Query Filter (on Name or Cuisines)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(query) ||
          r.cuisines.toLowerCase().includes(query)
      );
    }

    // 2. Cuisine Filter
    if (activeCuisine !== 'All') {
      list = list.filter((r) =>
        r.cuisines.toLowerCase().includes(activeCuisine.toLowerCase())
      );
    }

    // 3. Sorting
    if (sortBy === 'rating') {
      list.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    } else if (sortBy === 'time') {
      list.sort((a, b) => parseInt(a.time) - parseInt(b.time));
    } else if (sortBy === 'cost') {
      list.sort((a, b) => {
        const costA = parseInt(a.cost.replace(/[^\d]/g, ''));
        const costB = parseInt(b.cost.replace(/[^\d]/g, ''));
        return costA - costB;
      });
    }

    return list;
  }, [searchQuery, activeCuisine, sortBy]);

  // Navigate to Restaurant Detail View
  const handleSelectRestaurant = (restaurant) => {
    setActiveRestaurant(restaurant);
  };

  // --- RENDERING VIEWS ---
  const renderMainContent = () => {
    // If a restaurant is selected, show details regardless of current tab (acting as sub-view of home/search)
    if (activeRestaurant) {
      return (
        <RestaurantDetails
          restaurant={activeRestaurant}
          cart={cart}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onBack={() => setActiveRestaurant(null)}
        />
      );
    }

    switch (currentView) {
      case 'search':
        return (
          <div className="search-view-container animate-fade-in">
            <div className="search-banner">
              <h2>Find your favorite food in Noida</h2>
              <p>Search from Noida's top restaurant chains & local delights</p>
            </div>
            
            {/* Search inputs */}
            <div className="search-panel">
              <div className="search-bar-wrap">
                <Search size={20} className="search-icon-svg" />
                <input
                  type="text"
                  placeholder="Search for restaurants, cuisines, or dishes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="main-search-input"
                  autoFocus
                />
              </div>
            </div>

            {/* Filter Pills */}
            <div className="filter-scroll-wrapper">
              <div className="filters-title">
                <SlidersHorizontal size={16} />
                <span>Filters:</span>
              </div>
              <div className="filter-pills-list">
                {filterCuisines.map((cuisine) => (
                  <button
                    key={cuisine}
                    className={`filter-pill ${activeCuisine === cuisine ? 'active' : ''}`}
                    onClick={() => setActiveCuisine(cuisine)}
                  >
                    {cuisine}
                  </button>
                ))}
              </div>
            </div>

            {/* Sorting Panel */}
            <div className="sorting-row">
              <div className="sort-title">
                <ArrowUpDown size={16} />
                <span>Sort By:</span>
              </div>
              <div className="sort-buttons">
                <button
                  className={`sort-tab-btn ${sortBy === 'default' ? 'active' : ''}`}
                  onClick={() => setSortBy('default')}
                >
                  Relevance
                </button>
                <button
                  className={`sort-tab-btn ${sortBy === 'rating' ? 'active' : ''}`}
                  onClick={() => setSortBy('rating')}
                >
                  Rating
                </button>
                <button
                  className={`sort-tab-btn ${sortBy === 'time' ? 'active' : ''}`}
                  onClick={() => setSortBy('time')}
                >
                  Delivery Time
                </button>
                <button
                  className={`sort-tab-btn ${sortBy === 'cost' ? 'active' : ''}`}
                  onClick={() => setSortBy('cost')}
                >
                  Cost: Low to High
                </button>
              </div>
            </div>

            {/* Grid display */}
            <section className="content-section">
              <div className="section-heading">
                <h2>Matched Restaurants ({processedRestaurants.length})</h2>
                <div className="section-rule" />
              </div>
              
              {processedRestaurants.length > 0 ? (
                <div className="restaurant-grid">
                  {processedRestaurants.map((restaurant) => (
                    <RestaurantCard
                      key={restaurant.name}
                      restaurant={restaurant}
                      onClick={() => handleSelectRestaurant(restaurant)}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-search-state">
                  <p>No restaurants match your active search or filters. Try clearing your queries!</p>
                  <button 
                    className="secondary-btn" 
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCuisine('All');
                      setSortBy('default');
                    }}
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </section>
          </div>
        );

      case 'cart':
        return (
          <Cart
            cart={cart}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
            onClearCart={handleClearCart}
            onPlaceOrder={handlePlaceOrder}
            onBackToShop={() => {
              setCurrentView('home');
              window.location.hash = 'home';
            }}
          />
        );

      case 'tracking':
        return activeOrder ? (
          <OrderTracking
            activeOrder={activeOrder}
            onGoHome={() => {
              setActiveOrder(null);
              setCurrentView('home');
              window.location.hash = 'home';
            }}
          />
        ) : (
          <div className="empty-search-state">
            <p>No active orders are being tracked right now.</p>
            <button className="primary-action-btn" onClick={() => {
              setCurrentView('home');
              window.location.hash = 'home';
            }}>
              Go to Home
            </button>
          </div>
        );

      case 'help':
        return <Help />;

      case 'home':
      default:
        return (
          <div className="home-dashboard animate-fade-in">
            {/* Promo banner strip */}
            <div className="promo-banner">
              <div className="promo-text">
                <h2>Up to 50% OFF</h2>
                <p>On top cuisines & free delivery above ₹500. Order now!</p>
              </div>
              <button 
                className="banner-action-btn" 
                onClick={() => {
                  setCurrentView('search');
                  window.location.hash = 'search';
                }}
              >
                Order Now
              </button>
            </div>

            {/* Quick Cuisine Filters (Aesthetic Circles) */}
            <section className="content-section">
              <div className="section-heading">
                <h2>What's on your mind?</h2>
                <div className="section-rule" />
              </div>
              <div className="mind-cuisines-strip">
                {[
                  { name: 'Chinese', label: 'Chinese', img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=150&q=80' },
                  { name: 'North Indian', label: 'North Indian', img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=150&q=80' },
                  { name: 'Pizzas', label: 'Pizza', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=150&q=80' },
                  { name: 'Burgers', label: 'Burger', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=150&q=80' },
                  { name: 'South Indian', label: 'South Indian', img: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=150&q=80' },
                  { name: 'Desserts', label: 'Desserts', img: 'https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&w=150&q=80' }
                ].map(item => (
                  <div 
                    key={item.name} 
                    className="mind-cuisine-item"
                    onClick={() => {
                      setActiveCuisine(item.name);
                      setCurrentView('search');
                      window.location.hash = 'search';
                    }}
                  >
                    <div className="circle-image-wrap">
                      <img src={item.img} alt={item.label} />
                    </div>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Featured Section */}
            <section className="content-section">
              <div className="section-heading">
                <h2>Top restaurant chains in Noida</h2>
                <div className="section-rule" />
              </div>
              <div className="restaurant-strip">
                {featuredRestaurants.map((restaurant) => (
                  <RestaurantCard
                    key={`feat-${restaurant.name}`}
                    restaurant={restaurant}
                    onClick={() => handleSelectRestaurant(restaurant)}
                  />
                ))}
              </div>
            </section>

            {/* Delivery Section */}
            <section className="content-section">
              <div className="section-heading">
                <h2>Restaurants with online food delivery in Noida</h2>
                <div className="section-rule" />
              </div>
              <div className="restaurant-grid">
                {deliveryRestaurants.map((restaurant) => (
                  <RestaurantCard
                    key={`deliv-${restaurant.name}`}
                    restaurant={restaurant}
                    onClick={() => handleSelectRestaurant(restaurant)}
                  />
                ))}
              </div>
            </section>
          </div>
        );
    }
  };

  return (
    <div className="App" id="home">
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        cartItemsCount={cartItemsCount}
        setActiveRestaurant={setActiveRestaurant}
        setActiveOrder={setActiveOrder}
      />

      <main className="page-shell">
        <section className="hero-space" aria-hidden="true" />
        {renderMainContent()}
      </main>

      <footer className="site-footer">
        <div className="footer-brand-wrap">
          <div className="footer-brand">Food Genie</div>
          <p>© 2026 Food Genie Technologies Pvt. Ltd</p>
        </div>
        {footerColumns.map((column) => (
          <div key={column.title} className="footer-column">
            <h3>{column.title}</h3>
            {column.items.map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().includes('help') ? 'help' : 'home'}`}
                onClick={() => {
                  if (item.toLowerCase().includes('help')) {
                    setCurrentView('help');
                    window.location.hash = 'help';
                  } else {
                    setCurrentView('home');
                    window.location.hash = 'home';
                  }
                  setActiveRestaurant(null);
                  setActiveOrder(null);
                }}
              >
                {item}
              </a>
            ))}
          </div>
        ))}
      </footer>
    </div>
  );
}

export default App;
