'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui'
import type { Order } from '@/types'
import { formatPrice, getOrderStatusLabel } from '@/lib/utils'

export default function OrderSuccessPage() {
  const [order, setOrder] = useState<Order | null>(null)
  useEffect(() => {
    try {
      const raw = localStorage.getItem('wil_last_order')
      if (raw) setOrder(JSON.parse(raw))
    } catch {}
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center px-5 pt-20" style={{ background: 'var(--bg-base)' }}>
      <div className="w-full max-w-lg">
        {/* Success icon */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)' }}>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" style={{ color: '#4ade80' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
            </svg>
          </div>
          <h1 className="text-white text-2xl font-bold mb-2">訂單已成立！</h1>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            感謝您的訂購，客服人員將於 1 個工作日內與您聯繫。
          </p>
        </div>

        {order && (
          <div className="rounded-xl p-6 mb-6" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
            <div className="flex items-center justify-between mb-4 pb-4" style={{ borderBottom: '1px solid var(--border)' }}>
              <div>
                <p className="text-[11px] mb-0.5" style={{ color: 'var(--text-muted)' }}>訂單編號</p>
                <p className="text-white font-bold tracking-wider text-sm">{order.orderNumber}</p>
              </div>
              <span className="text-[11px] px-2.5 py-1 rounded-full"
                style={{ background: 'rgba(234,179,8,0.1)', color: '#facc15', border: '1px solid rgba(234,179,8,0.2)' }}>
                {getOrderStatusLabel(order.status)}
              </span>
            </div>
            <div className="space-y-2 mb-4">
              {order.items.map(i => (
                <div key={i.productId} className="flex justify-between text-xs">
                  <span style={{ color: 'var(--text-secondary)' }}>{i.name} × {i.quantity}</span>
                  <span className="text-white">{formatPrice(i.price * i.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between pt-3" style={{ borderTop: '1px solid var(--border)' }}>
              <span className="text-sm" style={{ color: 'var(--text-muted)' }}>訂單總計</span>
              <span className="font-bold" style={{ color: 'var(--accent)' }}>{formatPrice(order.totalAmount)}</span>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/account/orders" className="flex-1">
            <Button variant="secondary" size="lg" className="w-full">查看訂單</Button>
          </Link>
          <Link href="/products" className="flex-1">
            <Button size="lg" className="w-full">繼續購物</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
