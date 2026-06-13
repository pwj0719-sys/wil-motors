'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/lib/utils'
import { PageHero, PageContainer, EmptyState, Button } from '@/components/ui'

export default function CartPage() {
  const { items, totalItems, totalAmount, removeItem, updateQuantity, clearCart } = useCart()

  if (!items.length) return (
    <>
      <PageHero title="購物車" eyebrow="CART" />
      <PageContainer>
        <EmptyState icon="🛒" title="購物車是空的" description="快去挑選您喜愛的商品"
          action={<Link href="/products"><Button>瀏覽商品</Button></Link>} />
      </PageContainer>
    </>
  )

  return (
    <>
      <PageHero title="購物車" eyebrow="CART" subtitle={`共 ${totalItems} 件商品`} />
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-3">
            {items.map(item => (
              <div key={item.productId} className="flex gap-4 p-4 rounded-xl"
                style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0"
                  style={{ background: 'var(--bg-overlay)' }}>
                  <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium line-clamp-2">{item.name}</p>
                  <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>{item.category}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center rounded-lg overflow-hidden"
                      style={{ border: '1px solid var(--border-light)' }}>
                      <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="w-8 h-8 text-xs flex items-center justify-center transition-colors hover:bg-white/5"
                        style={{ color: 'var(--text-muted)' }}>−</button>
                      <span className="w-10 text-center text-xs text-white font-medium"
                        style={{ borderLeft: '1px solid var(--border-light)', borderRight: '1px solid var(--border-light)' }}>
                        {item.quantity}
                      </span>
                      <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="w-8 h-8 text-xs flex items-center justify-center transition-colors hover:bg-white/5"
                        style={{ color: 'var(--text-muted)' }}>＋</button>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-bold" style={{ color: 'var(--accent)' }}>
                        {formatPrice(item.price * item.quantity)}
                      </span>
                      <button onClick={() => removeItem(item.productId)}
                        className="text-[11px] transition-colors" style={{ color: 'var(--text-ghost)' }}
                        onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#f87171')}
                        onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-ghost)')}>
                        移除
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div className="text-right pt-1">
              <button onClick={clearCart} className="text-xs transition-colors"
                style={{ color: 'var(--text-ghost)' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#f87171')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-ghost)')}>
                清空購物車
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="p-6 rounded-xl sticky top-20" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
            <p className="text-white font-semibold mb-5">訂單摘要</p>
            <div className="space-y-2.5 mb-5 text-sm">
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-muted)' }}>小計 ({totalItems} 件)</span>
                <span className="text-white">{formatPrice(totalAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-muted)' }}>運費</span>
                <span style={{ color: '#4ade80' }}>免費</span>
              </div>
            </div>
            <div className="flex justify-between py-4 mb-5" style={{ borderTop: '1px solid var(--border)' }}>
              <span className="text-white font-medium text-sm">總計</span>
              <span className="font-black text-lg" style={{ color: 'var(--accent)' }}>{formatPrice(totalAmount)}</span>
            </div>
            <Link href="/checkout">
              <Button size="lg" className="w-full">前往結帳</Button>
            </Link>
            <Link href="/products" className="block text-center text-xs mt-4 transition-colors"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}>
              繼續購物
            </Link>
          </div>
        </div>
      </PageContainer>
    </>
  )
}
