'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import AccountSidebar from '@/components/auth/AccountSidebar'
import { PageContainer, PageHero, EmptyState } from '@/components/ui'
import { formatDate, formatPrice, getOrderStatusLabel, getOrderStatusColor } from '@/lib/utils'

export default function OrdersPage() {
  const { isAuthenticated, isLoading, getOrders } = useAuth()
  const router = useRouter()
  useEffect(() => { if (!isLoading && !isAuthenticated) router.push('/login') }, [isLoading, isAuthenticated, router])
  if (isLoading) return null
  const orders = getOrders()

  return (
    <>
      <PageHero title="訂單紀錄" eyebrow="ORDERS" subtitle={`共 ${orders.length} 筆訂單`} />
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <AccountSidebar />
          <div className="lg:col-span-3">
            {orders.length === 0 ? (
              <EmptyState icon="📋" title="尚無訂單" description="您還沒有下過訂單"
                action={<Link href="/products" className="inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-medium text-white"
                  style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)' }}>去選購</Link>} />
            ) : (
              <div className="space-y-4">
                {orders.map(o => (
                  <div key={o.id} className="rounded-xl p-5" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                    <div className="flex items-center justify-between mb-4 pb-4" style={{ borderBottom: '1px solid var(--border)' }}>
                      <div>
                        <p className="text-white text-sm font-semibold">{o.orderNumber}</p>
                        <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>{formatDate(o.createdAt)}</p>
                      </div>
                      <span className={`text-[11px] px-2.5 py-1 rounded-full ${getOrderStatusColor(o.status)}`}>{getOrderStatusLabel(o.status)}</span>
                    </div>
                    <div className="space-y-1.5 mb-4">
                      {o.items.map(i => (
                        <div key={i.productId} className="flex justify-between text-xs">
                          <span style={{ color: 'var(--text-secondary)' }}>{i.name} × {i.quantity}</span>
                          <span className="text-white">{formatPrice(i.price * i.quantity)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px solid var(--border)' }}>
                      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>訂單總計</span>
                      <span className="font-bold text-sm" style={{ color: 'var(--accent)' }}>{formatPrice(o.totalAmount)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </PageContainer>
    </>
  )
}
