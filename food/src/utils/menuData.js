export const generateMenu = (restaurantName, cuisines) => {
  const cuisineList = cuisines.toLowerCase();
  const menuItems = [];

  // Helper to create a dish
  const createDish = (name, price, description, isVeg, image, rating = '4.2', tag = null) => ({
    id: `${restaurantName.replace(/\s+/g, '-').toLowerCase()}-${name.replace(/\s+/g, '-').toLowerCase()}`,
    name,
    price,
    description,
    isVeg,
    image,
    rating,
    tag
  });

  // South Indian dishes
  if (cuisineList.includes('south indian')) {
    menuItems.push(
      createDish('Masala Dosa', 120, 'Crispy rice crepe filled with spiced potato mash, served with coconut chutney and sambar.', true, 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=400&q=80', '4.7', 'Best Seller'),
      createDish('Idli Sambar (2 Pcs)', 80, 'Steamed soft rice cakes served with hot lentil soup (sambar) and fresh coconut chutney.', true, 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80', '4.5'),
      createDish('Medu Vada (2 Pcs)', 90, 'Deep fried savory lentil doughnuts, crispy on the outside and soft inside.', true, 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=400&q=80', '4.4'),
      createDish('Filter Coffee', 50, 'Traditional South Indian chicory-blended milk coffee brewed in a brass filter.', true, 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80', '4.8', 'Must Try')
    );
  }

  // Biryani & Mughlai
  if (cuisineList.includes('biryani') || cuisineList.includes('mughlai')) {
    menuItems.push(
      createDish('Special Chicken Biryani', 290, 'Long-grain basmati rice cooked with succulent chicken pieces, blended with aromatic spices and saffron.', false, 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80', '4.8', 'Best Seller'),
      createDish('Paneer Tikka Biryani', 260, 'Fragrant basmati rice layered with marinated paneer cubes cooked in a clay oven.', true, 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80', '4.3'),
      createDish('Chicken Butter Masala', 310, 'Tender boneless chicken roasted in tandoor and cooked in a rich, creamy, tomato-butter sauce.', false, 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=400&q=80', '4.6', 'Chef Special'),
      createDish('Garlic Naan (1 Pc)', 60, 'Soft leavened flatbread brushed with butter and minced garlic, baked in tandoor.', true, 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&q=80', '4.5')
    );
  }

  // Pizzas & Fast Food
  if (cuisineList.includes('pizzas') || cuisineList.includes('fast food') || cuisineList.includes('italian')) {
    menuItems.push(
      createDish('Double Cheese Margherita Pizza', 240, 'Classic pizza with extra mozzarella cheese, tomato sauce, and fresh basil leaves.', true, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80', '4.6', 'Best Seller'),
      createDish('Spicy Paneer & Onion Pizza', 280, 'Topped with spicy marinated paneer cubes, crunchy red onions, green chilies, and mozzarella.', true, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80', '4.4'),
      createDish('Crispy Chicken Burger', 150, 'Crispy fried chicken breast fillet topped with lettuce, fresh tomatoes, and creamy mayonnaise.', false, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80', '4.5', 'Trending'),
      createDish('Garlic Breadsticks', 110, 'Freshly baked garlic bread, soft inside and served with cheese dip.', true, 'https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&w=400&q=80', '4.2')
    );
  }

  // Chinese & Asian
  if (cuisineList.includes('chinese') || cuisineList.includes('asian') || cuisineList.includes('tibetan')) {
    menuItems.push(
      createDish('Veg Hakka Noodles', 180, 'Stir-fried noodles with crisp colorful vegetables, seasoned with garlic, ginger, and soy sauce.', true, 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80', '4.4'),
      createDish('Chilli Chicken (Dry)', 240, 'Deep fried marinated chicken chunks tossed in spicy soy sauce with onions and bell peppers.', false, 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80', '4.6', 'Must Try'),
      createDish('Steamed Momos (6 Pcs)', 130, 'Delicate dumplings filled with minced fresh vegetables, steamed and served with spicy red chutney.', true, 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=400&q=80', '4.5', 'Trending'),
      createDish('Veg Manchurian Gravy', 200, 'Deep-fried vegetable balls in a sweet, sour, and spicy Manchurian sauce.', true, 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80', '4.3')
    );
  }

  // Bakery & Desserts
  if (cuisineList.includes('sweets') || cuisineList.includes('desserts') || cuisineList.includes('bakery')) {
    menuItems.push(
      createDish('Chocolate Truffle Cake Slice', 140, 'Decadent chocolate sponge layered with smooth chocolate ganache and chocolate shavings.', true, 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&q=80', '4.9', 'Chef Special'),
      createDish('Hot Gulab Jamun (2 Pcs)', 70, 'Soft, melt-in-the-mouth fried dumplings made of milk solids, soaked in cardamom flavored sugar syrup.', true, 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80', '4.8', 'Best Seller'),
      createDish('Red Velvet Cupcake', 90, 'Classic red velvet cake cupcake topped with rich and creamy vanilla cream cheese frosting.', true, 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=400&q=80', '4.6'),
      createDish('Kesar Rasmalai (2 Pcs)', 90, 'Flattened cottage cheese balls soaked in sweet, saffron flavored condensed milk.', true, 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80', '4.7')
    );
  }

  // General North Indian / Home Food fallback if list is short or matches
  if (menuItems.length === 0 || cuisineList.includes('north indian') || cuisineList.includes('home food')) {
    menuItems.push(
      createDish('Dal Makhani', 190, 'Creamy, slow-cooked black lentils and red kidney beans finished with butter and fresh cream.', true, 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&q=80', '4.5', 'Best Seller'),
      createDish('Kadhai Paneer', 230, 'Fresh cottage cheese cubes cooked with bell peppers and tomatoes in a freshly ground spice mix.', true, 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&q=80', '4.6'),
      createDish('Tandoori Roti (Plain)', 20, 'Whole wheat flatbread baked in a traditional clay oven.', true, 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&q=80', '4.2'),
      createDish('Gulab Jamun (1 Pc)', 35, 'Sweet syrup-soaked milk dumpling.', true, 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80', '4.5')
    );
  }

  // Return unique dishes (remove duplicates just in case)
  return Array.from(new Map(menuItems.map(item => [item.name, item])).values());
};
