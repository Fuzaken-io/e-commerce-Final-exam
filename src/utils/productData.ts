import { Product } from "./ecommerceTypes";

// Product data — replace with API fetch or database in production
export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
    description: "Noise-cancelling wireless headphones.",
    category: "Electronics",
  },
  {
    id: 2,
    name: "Running Shoes",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop",
    description: "Lightweight running shoes.",
    category: "Footwear",
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
    description: "Smartwatch with health tracking.",
    category: "Electronics",
  },
  {
    id: 4,
    name: "Backpack",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop",
    description: "Stylish backpack with laptop compartment.",
    category: "Accessories",
  },
  {
    id: 5,
    name: "Sunglasses",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=300&fit=crop",
    description: "UV-protected polarized sunglasses.",
    category: "Accessories",
  },
  {
    id: 6,
    name: "Water Bottle",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=300&fit=crop",
    description: "Insulated stainless steel bottle.",
    category: "Lifestyle",
  },
];
