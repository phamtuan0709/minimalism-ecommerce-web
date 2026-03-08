export interface ProductImage {
  id: string
  url: string
  altText?: string
  isPrimary: boolean
  sortOrder: number
}

export interface ProductVariant {
  id: string
  color: string
  size: string
  sku: string
  stock: number
}

export interface Category {
  id: string
  name: string
  slug: string
  parentId?: string
}

export interface Product {
  id: string
  name: string
  slug: string
  description?: string
  material?: string
  categoryId: string
  category: Category
  basePrice: number
  salePrice?: number
  status: 'active' | 'inactive' | 'draft'
  isFeatured: boolean
  isFlashSale: boolean
  images: ProductImage[]
  variants: ProductVariant[]
}

export interface CartItem {
  id: string
  variantId: string
  variant: ProductVariant & { product: Product }
  quantity: number
}

export interface Cart {
  id: string
  items: CartItem[]
}

export interface Address {
  id: string
  fullName: string
  phone: string
  address: string
  district: string
  city: string
  isDefault: boolean
}

export interface Customer {
  id: string
  name: string
  phone?: string
  dob?: string
  avatar?: string
  email: string
}

export interface OrderItem {
  id: string
  quantity: number
  price: number
  productName: string
  variantInfo: string
}

export interface Order {
  id: string
  status: 'pending' | 'confirmed' | 'shipping' | 'delivered' | 'cancelled'
  subtotal: number
  discount: number
  shippingFee: number
  total: number
  paymentMethod: string
  createdAt: string
  items: OrderItem[]
}

export interface Voucher {
  id: string
  code: string
  type: 'percent' | 'fixed' | 'freeship'
  value: number
  minOrder?: number
}

export interface Review {
  id: string
  customerId: string
  rating: number
  title?: string
  content: string
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
  customer: { name: string }
}

export interface Banner {
  id: string
  title: string
  imageUrl: string
  linkUrl?: string
}

export interface Collection {
  id: string
  name: string
  slug: string
  imageUrl?: string
  description?: string
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}
