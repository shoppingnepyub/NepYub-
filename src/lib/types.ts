// Core domain types shared across customer, admin, and seller panels.
// These mirror the Firestore schema documented in README.md.

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "packed"
  | "shipped"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export type PaymentMethod = "cod" | "esewa" | "khalti" | "fonepay" | "bank_transfer";

export interface Address {
  id: string;
  fullName: string;
  mobile: string;
  province: string;
  district: string;
  municipality: string;
  ward: string;
  streetAddress: string;
  landmark?: string;
  isDefault?: boolean;
}

export interface ProductImage {
  url: string;
  alt: string;
}

export interface ProductReview {
  id: string;
  userName: string;
  rating: number; // 1-5
  comment: string;
  images?: string[];
  createdAt: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  brand: string;
  category: string;
  price: number; // current price in NPR
  originalPrice?: number; // for showing discount strike-through
  currency: "NPR";
  stock: number;
  images: ProductImage[];
  videoUrl?: string;
  description: string;
  specifications: Record<string, string>;
  rating: number;
  reviewCount: number;
  reviews?: ProductReview[];
  sellerId: string;
  sellerName: string;
  deliveryEstimateDays: number;
  tags?: ("flash-sale" | "trending" | "new-arrival" | "best-seller" | "recommended")[];
  flashSaleEndsAt?: string; // ISO date, only when tagged flash-sale
}

export interface CartItem {
  productId: string;
  title: string;
  image: string;
  price: number;
  quantity: number;
  stock: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  shippingAddress: Address;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string; // lucide-react icon name
}

export interface Seller {
  id: string;
  storeName: string;
  ownerName: string;
  mobile: string;
  email: string;
  approved: boolean;
  rating: number;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email?: string;
  mobile?: string;
  photoUrl?: string;
  role: "customer" | "admin" | "seller";
  addresses: Address[];
  wishlist: string[]; // product ids
  createdAt: string;
}
