// Sample data used until Firestore is connected and seeded.
// Mirrors the shape of the real Firestore documents, so swapping mock
// functions for Firestore queries later is a drop-in change.
import type { Category, Product } from "./types";

export const categories: Category[] = [
  { id: "electronics", name: "Electronics", slug: "electronics", icon: "Cpu" },
  { id: "mobiles", name: "Mobile Phones", slug: "mobile-phones", icon: "Smartphone" },
  { id: "laptops", name: "Laptops", slug: "laptops", icon: "Laptop" },
  { id: "cameras", name: "Cameras", slug: "cameras", icon: "Camera" },
  { id: "gaming", name: "Gaming", slug: "gaming", icon: "Gamepad2" },
  { id: "fashion", name: "Fashion", slug: "fashion", icon: "Shirt" },
  { id: "home-appliances", name: "Home Appliances", slug: "home-appliances", icon: "Refrigerator" },
  { id: "beauty", name: "Beauty", slug: "beauty", icon: "Sparkles" },
  { id: "groceries", name: "Groceries", slug: "groceries", icon: "ShoppingBasket" },
  { id: "sports", name: "Sports", slug: "sports", icon: "Dumbbell" },
  { id: "health", name: "Health", slug: "health", icon: "HeartPulse" },
  { id: "watches", name: "Watches", slug: "watches", icon: "Watch" },
  { id: "automotive", name: "Automotive", slug: "automotive", icon: "Car" },
  { id: "toys", name: "Toys", slug: "toys", icon: "Blocks" },
  { id: "books", name: "Books", slug: "books", icon: "BookOpen" },
  { id: "accessories", name: "Accessories", slug: "accessories", icon: "Backpack" },
];

const img = (seed: string, alt: string) => ({
  url: `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=800&q=80`,
  alt,
});

export const products: Product[] = [
  {
    id: "p1",
    slug: "aurawave-noise-cancelling-headphones",
    title: "AuraWave Wireless Noise-Cancelling Headphones",
    brand: "AuraWave",
    category: "electronics",
    price: 6499,
    originalPrice: 9999,
    currency: "NPR",
    stock: 42,
    images: [
      img("photo-1505740420928-5e560c06d30e", "AuraWave headphones front view"),
      img("photo-1583394838336-acd977736f90", "AuraWave headphones on ear"),
    ],
    description:
      "Over-ear wireless headphones with active noise cancellation, 40-hour battery life, and fast USB-C charging. Built for daily commutes across Kathmandu traffic and long work-from-home calls alike.",
    specifications: {
      "Battery Life": "40 hours (ANC on)",
      Connectivity: "Bluetooth 5.3, USB-C, 3.5mm",
      Weight: "254g",
      Warranty: "1 year official warranty",
    },
    rating: 4.6,
    reviewCount: 312,
    sellerId: "s1",
    sellerName: "TechBazaar NP",
    deliveryEstimateDays: 2,
    tags: ["flash-sale", "best-seller"],
    flashSaleEndsAt: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "p2",
    slug: "pixel-lite-6-128gb",
    title: "Pixel Lite 6 Smartphone (128GB)",
    brand: "Pixel Lite",
    category: "mobiles",
    price: 34999,
    originalPrice: 39999,
    currency: "NPR",
    stock: 18,
    images: [img("photo-1598327105666-5b89351aff97", "Pixel Lite 6 smartphone")],
    description:
      "6.4-inch AMOLED display, triple camera setup, 5000mAh battery. Dual SIM, supports NTC and Ncell 4G bands.",
    specifications: {
      Display: "6.4in AMOLED, 120Hz",
      RAM: "8GB",
      Storage: "128GB",
      Battery: "5000mAh",
    },
    rating: 4.4,
    reviewCount: 189,
    sellerId: "s2",
    sellerName: "Mobile Hub Nepal",
    deliveryEstimateDays: 3,
    tags: ["trending", "new-arrival"],
  },
  {
    id: "p3",
    slug: "swiftbook-air-14-laptop",
    title: "SwiftBook Air 14\" Laptop, 16GB RAM",
    brand: "SwiftBook",
    category: "laptops",
    price: 89999,
    currency: "NPR",
    stock: 9,
    images: [img("photo-1496181133206-80ce9b88a853", "SwiftBook Air laptop")],
    description:
      "Lightweight 14-inch laptop for students and professionals. 16GB RAM, 512GB SSD, all-day battery life.",
    specifications: {
      Processor: "Octa-core, 3.2GHz",
      RAM: "16GB",
      Storage: "512GB SSD",
      Display: "14in FHD IPS",
    },
    rating: 4.7,
    reviewCount: 94,
    sellerId: "s1",
    sellerName: "TechBazaar NP",
    deliveryEstimateDays: 4,
    tags: ["featured", "best-seller"] as Product["tags"],
  },
  {
    id: "p4",
    slug: "himalaya-trail-running-shoes",
    title: "Himalaya Trail Running Shoes",
    brand: "TrailPeak",
    category: "sports",
    price: 3299,
    originalPrice: 4500,
    currency: "NPR",
    stock: 65,
    images: [img("photo-1542291026-7eec264c27ff", "Trail running shoes")],
    description:
      "Grippy outsole built for the hills around the Kathmandu valley. Breathable mesh upper, cushioned midsole.",
    specifications: {
      Material: "Mesh + rubber outsole",
      Sizes: "UK 6 - UK 11",
      Weight: "310g (per shoe, UK 9)",
    },
    rating: 4.5,
    reviewCount: 221,
    sellerId: "s3",
    sellerName: "Sports Corner",
    deliveryEstimateDays: 2,
    tags: ["flash-sale", "trending"],
    flashSaleEndsAt: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "p5",
    slug: "brewmate-electric-kettle",
    title: "BrewMate 1.7L Electric Kettle",
    brand: "BrewMate",
    category: "home-appliances",
    price: 1899,
    currency: "NPR",
    stock: 120,
    images: [img("photo-1541167760496-1628856ab772", "Electric kettle")],
    description: "Fast-boil stainless steel kettle with auto shut-off and boil-dry protection.",
    specifications: { Capacity: "1.7L", Power: "1850W", Warranty: "6 months" },
    rating: 4.3,
    reviewCount: 402,
    sellerId: "s4",
    sellerName: "HomeEssentials",
    deliveryEstimateDays: 2,
    tags: ["best-seller", "recommended"],
  },
  {
    id: "p6",
    slug: "glowderm-vitamin-c-serum",
    title: "GlowDerm Vitamin C Serum 30ml",
    brand: "GlowDerm",
    category: "beauty",
    price: 1250,
    currency: "NPR",
    stock: 200,
    images: [img("photo-1620916566398-39f1143ab7be", "Vitamin C serum bottle")],
    description: "Brightening serum with 15% Vitamin C, suited for daily use under sunscreen.",
    specifications: { Volume: "30ml", "Skin Type": "All skin types" },
    rating: 4.2,
    reviewCount: 158,
    sellerId: "s5",
    sellerName: "Beauty Bazaar",
    deliveryEstimateDays: 3,
    tags: ["new-arrival", "recommended"],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByTag(tag: NonNullable<Product["tags"]>[number]) {
  return products.filter((p) => p.tags?.includes(tag));
}

export function getRelatedProducts(product: Product, limit = 4) {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}
