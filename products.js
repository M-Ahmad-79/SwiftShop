// SwiftShop Products Database
// Array of product objects with detailed information

const products = [

  // ================= ELECTRONICS (8) =================
  {
    id: 13,
    name: "4K Ultra HD Smart TV",
    category: "Electronics",
    price: 799.99,
    image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=400&h=400&fit=crop",
    description: "55-inch 4K UHD Smart TV with built-in streaming apps"
  },
  {
    id: 14,
    name: "Gaming Laptop RTX",
    category: "Electronics",
    price: 1499.99,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=400&fit=crop",
    description: "High-performance gaming laptop with RTX graphics card"
  },
  {
    id: 15,
    name: "Wireless Mouse Pro",
    category: "Electronics",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop",
    description: "Ergonomic wireless mouse with adjustable DPI"
  },
  {
    id: 16,
    name: "USB-C Fast Charger",
    category: "Electronics",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&h=400&fit=crop",
    description: "65W fast charger compatible with laptops and smartphones"
  },
  {
    id: 17,
    name: "Noise Cancelling Earbuds",
    category: "Electronics",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop",
    description: "True wireless earbuds with active noise cancellation"
  },
  {
    id: 18,
    name: "DSLR Camera Kit",
    category: "Electronics",
    price: 899.99,
    image: "https://images.unsplash.com/photo-1519183071298-a2962be96a5b?w=400&h=400&fit=crop",
    description: "Professional DSLR camera with 18-55mm lens"
  },
  {
    id: 19,
    name: "Tablet 10-inch",
    category: "Electronics",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop",
    description: "10-inch tablet perfect for entertainment and work"
  },
  {
    id: 20,
    name: "External SSD 1TB",
    category: "Electronics",
    price: 139.99,
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400&h=400&fit=crop",
    description: "Portable 1TB SSD with ultra-fast data transfer speed"
  },

  // ================= CLOTHING (8) =================
  {
    id: 21,
    name: "Men's Casual Hoodie",
    category: "Clothing",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=400&fit=crop",
    description: "Comfortable cotton hoodie for everyday wear"
  },
  {
    id: 22,
    name: "Women's Summer Dress",
    category: "Clothing",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1495121605193-b116b5b09a99?w=400&h=400&fit=crop",
    description: "Lightweight floral summer dress"
  },
  {
    id: 23,
    name: "Formal Men's Suit",
    category: "Clothing",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=400&h=400&fit=crop",
    description: "Elegant slim-fit formal suit for special occasions"
  },
  {
    id: 24,
    name: "Women's Handbag",
    category: "Clothing",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop",
    description: "Stylish leather handbag with spacious interior"
  },
  {
    id: 25,
    name: "Men's Leather Shoes",
    category: "Clothing",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=400&h=400&fit=crop",
    description: "Premium leather formal shoes"
  },
  {
    id: 26,
    name: "Women's Sneakers",
    category: "Clothing",
    price: 74.99,
    image: "https://images.unsplash.com/photo-1528701800489-20be3c73a3a3?w=400&h=400&fit=crop",
    description: "Comfortable and stylish daily wear sneakers"
  },
  {
    id: 27,
    name: "Winter Jacket",
    category: "Clothing",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?w=400&h=400&fit=crop",
    description: "Warm insulated jacket for cold weather"
  },
  {
    id: 28,
    name: "Sports Cap",
    category: "Clothing",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1514996937319-344454492b37?w=400&h=400&fit=crop",
    description: "Adjustable cotton sports cap"
  },

  // ================= SPORTS (8) =================
  {
    id: 29,
    name: "Football Official Size",
    category: "Sports",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?w=400&h=400&fit=crop",
    description: "Durable football for training and matches"
  },
  {
    id: 30,
    name: "Cricket Bat Pro",
    category: "Sports",
    price: 99.99,
    image: "https://images.unsplash.com/photo-1595433562696-2f0b0c9e4e55?w=400&h=400&fit=crop",
    description: "Professional English willow cricket bat"
  },
  {
    id: 31,
    name: "Basketball Indoor",
    category: "Sports",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=400&h=400&fit=crop",
    description: "Indoor/outdoor basketball with strong grip"
  },
  {
    id: 32,
    name: "Dumbbell Set 20kg",
    category: "Sports",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=400&h=400&fit=crop",
    description: "Adjustable dumbbell set for home workouts"
  },
  {
    id: 33,
    name: "Skipping Rope",
    category: "Sports",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1594737625785-cb9c5cfe3e70?w=400&h=400&fit=crop",
    description: "Adjustable skipping rope for cardio exercise"
  },
  {
    id: 34,
    name: "Gym Gloves",
    category: "Sports",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=400&fit=crop",
    description: "Breathable anti-slip workout gloves"
  },
  {
    id: 35,
    name: "Cycling Helmet",
    category: "Sports",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1508973374-4f2b5a99d7a5?w=400&h=400&fit=crop",
    description: "Lightweight protective helmet for cycling"
  },
  {
    id: 36,
    name: "Badminton Set",
    category: "Sports",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1589820296156-2454bb8e6c64?w=400&h=400&fit=crop",
    description: "Complete badminton set with rackets and shuttlecocks"
  },

  // ================= HOME (8) =================
  {
    id: 37,
    name: "Modern Table Lamp",
    category: "Home",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
    description: "Stylish bedside table lamp with warm light"
  },
  {
    id: 38,
    name: "Wall Art Canvas",
    category: "Home",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400&h=400&fit=crop",
    description: "Abstract canvas wall art for modern interiors"
  },
  {
    id: 39,
    name: "Kitchen Knife Set",
    category: "Home",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1593032465171-8c2b3f7f5e58?w=400&h=400&fit=crop",
    description: "Professional stainless steel knife set"
  },
  {
    id: 40,
    name: "Bed Sheet Set Queen",
    category: "Home",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1585559605151-5b4d0f5e0f3b?w=400&h=400&fit=crop",
    description: "Soft microfiber queen size bed sheet set"
  },
  {
    id: 41,
    name: "Vacuum Cleaner",
    category: "Home",
    price: 159.99,
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=400&fit=crop",
    description: "Powerful vacuum cleaner with HEPA filter"
  },
  {
    id: 42,
    name: "Air Purifier",
    category: "Home",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1588776814546-ec7c36a6b4e4?w=400&h=400&fit=crop",
    description: "HEPA air purifier for clean indoor air"
  },
  {
    id: 43,
    name: "Non-Stick Cookware Set",
    category: "Home",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1584999734482-0361aecad844?w=400&h=400&fit=crop",
    description: "10-piece non-stick cookware set"
  },
  {
    id: 44,
    name: "Decorative Wall Clock",
    category: "Home",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1506086679525-9f6f39b21d6a?w=400&h=400&fit=crop",
    description: "Modern silent wall clock for living room"
  }

];


// Export for use in app.js (using global scope for vanilla JS)
// In a module system, you would use: export default products;