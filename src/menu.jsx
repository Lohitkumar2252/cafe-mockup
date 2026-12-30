const dishes = [
  // Starters
  {
    name: "Smoky Paneer Tikka",
    category: "Starters",
    price: 280,
    description: "Chargrilled paneer, house spices and mint chutney.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=700",
    veg: true,
    popular: true,
  },
  {
    name: "Garden Fresh Salad",
    category: "Starters",
    price: 220,
    description: "Seasonal greens, cherry tomatoes and citrus dressing.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
    veg: true,
  },
  {
    name: "Loaded Peri Peri Fries",
    category: "Starters",
    price: 190,
    description:
      "Crispy fries tossed in peri peri seasoning with a cheesy dip.",
    image: "https://images.unsplash.com/photo-1706711053549-f52f73a8960c?w=700",
    veg: true,
    popular: true,
  },
  {
    name: "Crispy Chicken Wings",
    category: "Starters",
    price: 320,
    description: "Fried wings glazed in smoky barbecue or spicy buffalo sauce.",
    image: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=700",
    veg: false,
  },

  // Sandwiches & Burgers
  {
    name: "Grilled Veg Club Sandwich",
    category: "Sandwiches & Burgers",
    price: 240,
    description:
      "Triple-layer toast with grilled veggies, cheese and herb mayo.",
    image: "https://images.unsplash.com/photo-1721035993986-2547b311f9df?w=700",
    veg: true,
  },
  {
    name: "Classic Chicken Burger",
    category: "Sandwiches & Burgers",
    price: 290,
    description:
      "Crispy chicken patty, lettuce, tomato and house sauce in a toasted bun.",
    image: "https://images.unsplash.com/photo-1761515397046-44035db91504?w=700",
    veg: false,
    popular: true,
  },
  {
    name: "Tandoori Paneer Wrap",
    category: "Sandwiches & Burgers",
    price: 260,
    description:
      "Tandoori paneer, crunchy veggies and mint mayo in a toasted wrap.",
    // No confirmed vegetarian paneer-wrap photo found online; add your own file here.
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReyOO0vOfPa_wdQC6du0KRRE2i1dBSlGkc44W237lCMw&s=10",
    veg: true,
    isNew: true,
  },

  // Pizza & Pasta
  {
    name: "Margherita Pizza",
    category: "Pizza & Pasta",
    price: 330,
    description:
      "Hand-stretched base, tomato sauce, mozzarella and fresh basil.",
    image: "https://images.unsplash.com/photo-1774806189017-f4c1f2760ad2?w=700",
    veg: true,
    popular: true,
  },
  {
    name: "Creamy Alfredo Pasta",
    category: "Pizza & Pasta",
    price: 310,
    description: "Penne in a garlic parmesan cream sauce with mushrooms.",
    image: "https://images.unsplash.com/photo-1791410300150-0752bc56717c?w=700",
    veg: true,
  },
  {
    name: "Peri Peri Chicken Pizza",
    category: "Pizza & Pasta",
    price: 380,
    description:
      "Peri peri chicken, onions, capsicum and mozzarella on a thin crust.",
    image: "https://images.unsplash.com/photo-1773620497483-aafa93392160?w=700",
    veg: false,
    isNew: true,
  },
  {
    name: "Pesto Penne Pasta",
    category: "Pizza & Pasta",
    price: 330,
    description: "Penne in basil pesto with sun-dried tomatoes and parmesan.",
    image: "https://images.unsplash.com/photo-1766706519060-d44bd9dc50f7?w=700",
    veg: true,
    isNew: true,
  },

  // Coffee
  {
    name: "Classic Cappuccino",
    category: "Coffee",
    price: 160,
    description: "Double espresso with steamed milk and a thick layer of foam.",
    image: "https://images.unsplash.com/photo-1564645276275-0c550b92af06?w=700",
    veg: true,
  },
  {
    name: "Hazelnut Latte",
    category: "Coffee",
    price: 190,
    description:
      "Smooth espresso, steamed milk and a hint of roasted hazelnut.",
    image: "https://images.unsplash.com/photo-1787501883022-2d3ad1c8c6a3?w=700",
    veg: true,
  },
  {
    name: "Cold Coffee",
    category: "Coffee",
    price: 170,
    description: "Blended chilled coffee with milk and ice cream.",
    image: "https://images.unsplash.com/photo-1767471716700-2b3aa77b1ab6?w=700",
    veg: true,
    popular: true,
  },
  {
    name: "Caramel Frappe",
    category: "Coffee",
    price: 210,
    description: "Iced blended coffee with caramel sauce and whipped cream.",
    image: "https://images.unsplash.com/photo-1756132540577-0a8da3e0f0f6?w=700",
    veg: true,
    isNew: true,
  },

  // Cold Beverages
  {
    name: "Fresh Mint Mojito",
    category: "Cold Beverages",
    price: 150,
    description: "Lime, fresh mint and soda over crushed ice.",
    image: "https://images.unsplash.com/photo-1632995561645-86a7777d3e7a?w=700",
    veg: true,
  },
  {
    name: "Mango Smoothie",
    category: "Cold Beverages",
    price: 180,
    description: "Ripe mango blended with yogurt and a touch of honey.",
    image: "https://images.unsplash.com/photo-1655476148304-1d1214683af4?w=700",
    veg: true,
  },
  {
    name: "Blue Lagoon Cooler",
    category: "Cold Beverages",
    price: 160,
    description: "Blue curaçao syrup, lemon and soda over ice.",
    image: "https://images.unsplash.com/photo-1654074518423-750767f571a9?w=700",
    veg: true,
    isNew: true,
  },

  // Desserts
  {
    name: "Warm Chocolate Brownie",
    category: "Desserts",
    price: 200,
    description:
      "Fudgy brownie served warm with vanilla ice cream and chocolate sauce.",
    image: "https://images.unsplash.com/photo-1780148686706-4af0349a6003?w=700",
    veg: true,
    popular: true,
  },
  {
    name: "Blueberry Cheesecake",
    category: "Desserts",
    price: 240,
    description:
      "Creamy baked cheesecake on a biscuit base with blueberry compote.",
    image: "https://images.unsplash.com/photo-1702925614886-50ad13c88d3f?w=700",
    veg: true,
  },
  {
    name: "Belgian Waffle",
    category: "Desserts",
    price: 220,
    description: "Crisp waffle with maple syrup, banana and whipped cream.",
    image: "https://images.unsplash.com/photo-1773533276932-4ee7ea1d6361?w=700",
    veg: true,
  },
  {
    name: "Nutella Stuffed Churros",
    category: "Desserts",
    price: 230,
    description:
      "Crispy cinnamon churros filled with Nutella, served with chocolate dip.",
    image: "https://images.unsplash.com/photo-1515579171902-e0c5f918b32b?w=700",
    veg: true,
    isNew: true,
  },
];

const testimonials = [
  {
    name: "Ananya S.",
    detail: "A lovely evening out",
    text: "Beautiful ambience, thoughtful presentation and food that feels made with care. A lovely place to spend an evening.",
  },
  {
    name: "Rahul M.",
    detail: "Food worth returning for",
    text: "The flavours were excellent, the staff were welcoming, and the whole experience felt relaxed and special.",
  },
  {
    name: "Priya R.",
    detail: "Little details, big difference",
    text: "Loved the attention to detail. From the first dish to dessert, everything felt well considered.",
  },
  {
    name: "Karthik V.",
    detail: "My new weekend spot",
    text: "The coffee is rich and balanced, and the pastries are fresh every time. I came for a quick cup and ended up staying for hours.",
  },
  {
    name: "Meera J.",
    detail: "Perfect for catching up",
    text: "Cosy seating, soft music and a menu that has something for everyone. We caught up with old friends without ever feeling rushed.",
  },
  {
    name: "Arjun D.",
    detail: "Great place to work from",
    text: "Quiet corners, reliable Wi-Fi and a cold brew that kept me going all afternoon. The team never made me feel hurried.",
  },
  {
    name: "Sneha P.",
    detail: "Dessert lovers, take note",
    text: "The desserts are the highlight. Beautifully plated, not too sweet, and paired perfectly with their signature coffee.",
  },
  {
    name: "Vikram T.",
    detail: "Warm service, every visit",
    text: "The staff remembered my order on my second visit, which says a lot. Consistently good food and a genuinely friendly atmosphere.",
  },
];
export { dishes, testimonials };
