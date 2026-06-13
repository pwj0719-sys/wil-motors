import type { Product, NewsArticle, Delivery, FaqItem, OrderStatus } from '@/types'
import productsData from '@/data/products.json'
import newsData from '@/data/news.json'
import deliveriesData from '@/data/deliveries.json'
import faqData from '@/data/faq.json'

// ─── Products ──────────────────────────────────────────
export function getAllProducts(): Product[] {
  return (productsData as unknown) as Product[]
}

export function getProductBySlug(slug: string): Product | undefined {
  return getAllProducts().find((p) => p.slug === slug)
}

export function getFeaturedProducts(): Product[] {
  return getAllProducts().filter((p) => p.featured)
}

export function getProductsByCategory(category: string): Product[] {
  return getAllProducts().filter((p) => p.category === category)
}

// ─── News ──────────────────────────────────────────────
export function getAllNews(): NewsArticle[] {
  return ((newsData as unknown) as NewsArticle[]).sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
}

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return getAllNews().find((n) => n.slug === slug)
}

export function getFeaturedNews(): NewsArticle[] {
  return getAllNews().filter((n) => n.featured)
}

// ─── Deliveries ────────────────────────────────────────
export function getAllDeliveries(): Delivery[] {
  return ((deliveriesData as unknown) as Delivery[]).sort(
    (a, b) => new Date(b.deliveryDate).getTime() - new Date(a.deliveryDate).getTime()
  )
}

export function getDeliveryBySlug(slug: string): Delivery | undefined {
  return getAllDeliveries().find((d) => d.slug === slug)
}

export function getFeaturedDeliveries(): Delivery[] {
  return getAllDeliveries().filter((d) => d.featured)
}

// ─── FAQ ───────────────────────────────────────────────
export function getAllFaq(): FaqItem[] {
  return (faqData as unknown) as FaqItem[]
}

export function getFaqByCategory(): Record<string, FaqItem[]> {
  const faqs = getAllFaq()
  return faqs.reduce(
    (acc, faq) => {
      if (!acc[faq.category]) acc[faq.category] = []
      acc[faq.category].push(faq)
      return acc
    },
    {} as Record<string, FaqItem[]>
  )
}

// ─── Orders ────────────────────────────────────────────
export function generateOrderNumber(): string {
  const now = new Date()
  const datePart = now.toISOString().slice(0, 10).replace(/-/g, '')
  const randPart = Math.floor(Math.random() * 9000 + 1000).toString()
  return `MW${datePart}${randPart}`
}

export function getOrderStatusLabel(status: OrderStatus): string {
  const map: Record<OrderStatus, string> = {
    pending: '待確認',
    confirmed: '已確認',
    processing: '處理中',
    shipped: '已出貨',
    delivered: '已交車',
    cancelled: '已取消',
  }
  return map[status]
}

export function getOrderStatusColor(status: OrderStatus): string {
  const map: Record<OrderStatus, string> = {
    pending: 'bg-yellow-900/40 text-yellow-300 border border-yellow-700/40',
    confirmed: 'bg-blue-900/40 text-blue-300 border border-blue-700/40',
    processing: 'bg-orange-900/40 text-orange-300 border border-orange-700/40',
    shipped: 'bg-purple-900/40 text-purple-300 border border-purple-700/40',
    delivered: 'bg-green-900/40 text-green-300 border border-green-700/40',
    cancelled: 'bg-red-900/40 text-red-300 border border-red-700/40',
  }
  return map[status]
}

// ─── Formatting ────────────────────────────────────────
export function formatPrice(price: number): string {
  return `NT$ ${price.toLocaleString('zh-TW')}`
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' })
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}
