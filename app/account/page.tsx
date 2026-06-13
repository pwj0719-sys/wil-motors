'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import AccountSidebar from '@/components/auth/AccountSidebar'
import { PageContainer, PageHero } from '@/components/ui'
import { formatDate, formatPrice, getOrderStatusLabel, getOrderStatusColor } from '@/lib/utils'

export default function AccountPage() {
  const { user, isAuthenticated, isLoading, getOrders } = useAuth()
  const router = useRouter()
  useEffect(() => { if (!isLoading && !isAuthenticated) router.push('/login') }, [isLoading, isAuthenticated, router])
  if (isLoading || !user) return null

  const orders = getOrders().slice(0, 3)

  return (
    <>
      <PageHero title="會員中心" eyebrow="ACCOUNT" subtitle={`歡迎回來，${user.name}`} />
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <AccountSidebar />
          <div className="lg:col-span-3 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: '累計訂單', value: getOrders().length },
                { label: '收藏商品', value: user.wishlist.length },
                { label: '會員天數', value: Math.floor((Date.now() - new Date(user.createdAt).getTime()) / 86400000) },
              ].map(s => (
                <div key={s.label} className="p-4 rounded-xl text-center" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                  <div className="text-2xl font-black" style={{ color: 'var(--accent)' }}>{s.value}</div>
                  <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Recent orders */}
            <div className="rounded-xl p-5" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
              <div className="flex items-center justify-between mb-4">
                <p className="text-white font-semibold text-sm">最近訂單</p>
                <Link href="/account/orders" className="text-xs transition-colors" style={{ color: 'var(--accent)' }}>查看全部</Link>
              </div>
              {orders.length === 0 ? (
                <p className="text-xs py-6 text-center" style={{ color: 'var(--text-ghost)' }}>尚無訂單紀錄</p>
              ) : orders.map(o => (
                <div key={o.id} className="flex items-center justify-between py-3" style={{ borderBottom: '1px solid var(--border)' }}>
                  <div>
                    <p className="text-white text-xs font-medium">{o.orderNumber}</p>
                    <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{formatDate(o.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold" style={{ color: 'var(--accent)' }}>{formatPrice(o.totalAmount)}</span>
                    <span className={`text-[11px] px-2 py-0.5 rounded-full ${getOrderStatusColor(o.status)}`}>{getOrderStatusLabel(o.status)}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Shortcuts */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { href: '/account/profile', icon: '👤', title: '修改資料', sub: '更新個人資訊' },
                { href: '/account/wishlist', icon: '♥', title: '收藏商品', sub: `${user.wishlist.length} 件收藏` },
              ].map(c => (
                <Link key={c.href} href={c.href} className="p-4 rounded-xl transition-all duration-200"
                  style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(249,115,22,0.3)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'}>
                  <div className="text-2xl mb-2">{c.icon}</div>
                  <p className="text-white text-sm font-medium">{c.title}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{c.sub}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </PageContainer>
    </>
  )
}
