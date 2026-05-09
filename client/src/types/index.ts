export interface Product {
  id: string;
  /** Legacy Mongo / old cart payloads */
  _id?: string;
  name: string;
  slug: string;
  description?: string;
  price: number;
  compareAtPrice?: number;
  image?: string;
  inStock?: boolean;
  featured?: boolean;
  category?: Category;
  brand?: { id: string; _id?: string; name: string };
}

export interface Category {
  id: string;
  _id?: string;
  name: string;
  slug: string;
  image?: string;
}

export interface User {
  _id?: string;
  name: string;
  email: string;
  role?: 'customer' | 'admin';
  addresses?: Address[];
}

export interface Address {
  _id: string;
  fullName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  isDefault?: boolean;
}

export interface Order {
  _id?: string;
  orderId: string;
  items: OrderItem[];
  subtotal?: number;
  shipping?: number;
  tax?: number;
  total: number;
  /** Street line when returned from Prisma; legacy nested object otherwise */
  shippingAddress?: string | (Address & { email?: string });
  shippingFullName?: string;
  shippingEmail?: string;
  shippingCity?: string;
  shippingPostalCode?: string;
  shippingCountry?: string;
  createdAt?: string;
  status?: string;
}

export interface OrderItem {
  product?: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Review {
  id: string;
  _id?: string;
  rating: number;
  comment: string;
  name?: string;
}

export interface ContentPage {
  title: string;
  body: string;
}

export interface PaginatedProducts {
  products: Product[];
  total: number;
  page: number;
  pages: number;
  limit?: number;
}

export interface PaginatedOrders {
  orders: Order[];
  page: number;
  pages: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ShippingAddressForm {
  fullName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}
