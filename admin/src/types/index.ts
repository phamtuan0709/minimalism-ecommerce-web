export interface Staff {
  id: string;
  accountId: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: 'ADMIN' | 'STAFF';
  permissions: string[];
  isActive: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface ProductImage {
  id: string;
  url: string;
  altText?: string;
  isPrimary: boolean;
  sortOrder: number;
}

export interface ProductVariant {
  id: string;
  color: string;
  size: string;
  sku: string;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  material?: string;
  categoryId: string;
  category: Category;
  basePrice: number;
  salePrice?: number;
  status: 'ACTIVE' | 'INACTIVE' | 'DRAFT';
  isFeatured: boolean;
  isFlashSale: boolean;
  createdAt: string;
  images: ProductImage[];
  variants: ProductVariant[];
}

export interface Customer {
  id: string;
  accountId: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  ordersCount: number;
  totalSpent: number;
  createdAt: string;
}

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PREPARING'
  | 'SHIPPING'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'RETURNED';

export type PaymentMethod = 'COD' | 'BANK_TRANSFER' | 'MOMO';
export type PaymentStatus = 'PENDING' | 'VERIFIED' | 'REJECTED' | 'REFUNDED';

export interface OrderItem {
  id: string;
  quantity: number;
  price: number;
  productName: string;
  variantInfo: string;
}

export interface Order {
  id: string;
  customerId: string;
  customer: Customer;
  status: OrderStatus;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  shippingName: string;
  shippingPhone: string;
  shippingAddress: string;
  shippingCity: string;
  note?: string;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
  payment?: { status: PaymentStatus; amount: number; evidence?: string };
}

export interface Voucher {
  id: string;
  code: string;
  type: 'PERCENTAGE' | 'FIXED';
  value: number;
  minOrder?: number;
  maxUses?: number;
  usedCount: number;
  isActive: boolean;
  expiresAt?: string;
  createdAt: string;
}

export interface Banner {
  id: string;
  title: string;
  imageUrl: string;
  linkUrl?: string;
  position: number;
  isActive: boolean;
  createdAt: string;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string;
  description?: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
}

export interface Review {
  id: string;
  customerId: string;
  productId: string;
  customer: { name: string };
  product: { name: string };
  rating: number;
  title?: string;
  content: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
}

export interface RMA {
  id: string;
  customerId: string;
  orderId: string;
  customer: Customer;
  order: { id: string; total: number };
  reason: string;
  description?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'COMPLETED';
  adminNote?: string;
  createdAt: string;
}

export interface RevenueData {
  month: string;
  revenue: number;
  orders: number;
}

export interface DashboardStats {
  revenueThisMonth: number;
  revenueGrowth: number;
  newOrders: number;
  ordersGrowth: number;
  totalProducts: number;
  totalCustomers: number;
  revenueChart: RevenueData[];
  recentOrders: Order[];
  topProducts: { name: string; count: number; revenue: number }[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
