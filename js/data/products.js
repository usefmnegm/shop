export const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 1200,
    originalPrice: 1500,
    image: "assets/images/products/product-1.jpg",
    category: "Audio",
    badge: "Sale",
    rating: 4.5,
    reviews: 128,
    description: "Premium wireless headphones with noise cancellation and 30-hour battery life.",
    specs: {
      color: ["Black", "White", "Blue"],
      warranty: "2 Years"
    },
    stock: 15,
    isNew: false,
    relatedIds: [2, 3]
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 2500,
    originalPrice: 3000,
    image: "assets/images/products/product-2.jpg",
    category: "Wearables",
    badge: "Sale",
    rating: 4.8,
    reviews: 95,
    description: "Advanced smartwatch with fitness tracking, heart rate monitor, and GPS.",
    specs: {
      color: ["Silver", "Black", "Gold"],
      size: ["S", "M", "L"],
      warranty: "1 Year"
    },
    stock: 8,
    isNew: true,
    relatedIds: [1, 4]
  },
  {
    id: 3,
    name: "Gaming Mouse",
    price: 600,
    originalPrice: 750,
    image: "assets/images/products/product-3.jpg",
    category: "Gaming",
    badge: "New",
    rating: 4.6,
    reviews: 203,
    description: "High-precision gaming mouse with customizable RGB lighting and ergonomic design.",
    specs: {
      color: ["Black", "White"],
      dpi: ["3200", "6400", "12800"],
      warranty: "2 Years"
    },
    stock: 25,
    isNew: true,
    relatedIds: [4, 1]
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 1800,
    originalPrice: 2000,
    image: "assets/images/products/product-4.jpg",
    category: "Gaming",
    badge: "Popular",
    rating: 4.7,
    reviews: 156,
    description: "Professional mechanical keyboard with hot-swappable switches and aluminum frame.",
    specs: {
      color: ["Black", "White"],
      layout: ["87-Key", "104-Key"],
      warranty: "3 Years"
    },
    stock: 0,
    isNew: false,
    relatedIds: [3, 2]
  }
];
