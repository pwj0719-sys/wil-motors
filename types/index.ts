// ─── Product ────────────────────────────────────────────────
export type ProductCategory =
  | '機車整車'
  | '零配件'
  | '安全帽'
  | '租車'
  | '其他'

export interface ProductSpec {
  [key: string]: string | number
}

export interface Product {
  id: string
  slug: string
  name: string
  category: ProductCategory
  description: string
  price: number
  salePrice?: number
  stock: number
  images: string[]
  specifications: ProductSpec
  featured: boolean
  createdAt: string
}

// ─── Cart ────────────────────────────────────────────────────
export interface CartItem {
  productId: string
  name: string
  price: number
  image: string
  quantity: number
  category: ProductCategory
}

export interface CartState {
  items: CartItem[]
  totalItems: number
  totalAmount: number
}

// ─── User ────────────────────────────────────────────────────
export interface User {
  id: string
  name: string
  email: string
  phone?: string
  address?: string
  wishlist: string[]
  createdAt: string
}

// ─── Order ───────────────────────────────────────────────────
export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'

export interface OrderItem {
  productId: string
  name: string
  price: number
  quantity: number
  image: string
}

export interface ShippingInfo {
  name: string
  phone: string
  address: string
  email: string
  note?: string
}

export interface Order {
  id: string
  orderNumber: string
  userId: string
  items: OrderItem[]
  shippingInfo: ShippingInfo
  status: OrderStatus
  subtotal: number
  shippingFee: number
  totalAmount: number
  paymentMethod: string
  createdAt: string
  updatedAt: string
}

// ─── News ────────────────────────────────────────────────────
export interface NewsArticle {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  coverImage: string
  category: string
  publishedAt: string
  featured: boolean
}

// ─── Delivery ────────────────────────────────────────────────
export interface Delivery {
  id: string
  slug: string
  customerName: string
  vehicleName: string
  vehicleModel?: string
  deliveryDate: string
  images: string[]
  testimonial?: string
  featured: boolean
}

// ─── FAQ ─────────────────────────────────────────────────────
export interface FaqItem {
  id: string
  question: string
  answer: string
  category: string
}

// ─── Contact Form ─────────────────────────────────────────────
export interface ContactFormData {
  name: string
  phone: string
  email: string
  subject: string
  message: string
}

// ─── Site Config ─────────────────────────────────────────────
export interface SiteConfig {
  siteName: string
  siteNameEn: string
  tagline: string
  phone: string
  email: string
  lineId: string
  lineUrl: string
  address: string
  googleMapUrl: string
  googleMapEmbed: string
  facebook: string
  instagram: string
  businessHours: {
    weekdays: string
    weekend: string
    holiday: string
  }
}
