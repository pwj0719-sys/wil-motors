'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { useAuth } from '@/context/AuthContext'
import { formatPrice, generateOrderNumber } from '@/lib/utils'
import { PageHero, PageContainer, FormInput, Button, EmptyState } from '@/components/ui'
import type { Order } from '@/types'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, totalAmount, clearCart } = useCart()
  const { user, isAuthenticated, addOrder } = useAuth()
  const [busy, setBusy] = useState(false)

  const [form, setForm] = useState({
    name: user?.name ?? '', phone: user?.phone ?? '',
    email: user?.email ?? '', address: user?.address ?? '',
    note: '', payment: 'store',
  })
  const [err, setErr] = useState<Record<string,string>>({})

  if (!items.length) return (
    <>
      <PageHero title="結帳" eyebrow="CHECKOUT" />
      <PageContainer>
        <EmptyState icon="🛒" title="購物車是空的" action={<Link href="/products"><Button>回到商品</Button></Link>} />
      </PageContainer>
    </>
  )

  const validate = () => {
    const e: Record<string,string> = {}
    if (!form.name.trim())  e.name    = '請填寫姓名'
    if (!form.phone.trim()) e.phone   = '請填寫電話'
    if (!form.email.includes('@')) e.email = '請填寫有效 Email'
    if (!form.address.trim()) e.address = '請填寫取車地址'
    setErr(e)
    return !Object.keys(e).length
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setBusy(true)
    await new Promise(r => setTimeout(r, 700))
    const order: Order = {
      id: `ord_${Date.now()}`,
      orderNumber: generateOrderNumber(),
      userId: user?.id ?? 'guest',
      items: items.map(i => ({ productId: i.productId, name: i.name, price: i.price, quantity: i.quantity, image: i.image })),
      shippingInfo: { name: form.name, phone: form.phone, email: form.email, address: form.address, note: form.note },
      status: 'pending',
      subtotal: totalAmount,
      shippingFee: 0,
      totalAmount,
      paymentMethod: form.payment,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    if (isAuthenticated) addOrder(order)
    localStorage.setItem('wil_last_order', JSON.stringify(order))
    clearCart()
    router.push('/order-success')
  }

  const f = (k: keyof typeof form) => ({
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm(p => ({ ...p, [k]: e.target.value })),
    error: err[k],
  })

  return (
    <>
      <PageHero title="結帳" eyebrow="CHECKOUT" subtitle="填寫取車資訊" />
      <PageContainer>
        <form onSubmit={submit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-5">
              {/* Contact */}
              <div className="p-6 rounded-xl" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                <p className="text-white font-semibold mb-5 text-sm">聯絡資訊</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormInput label="姓名 *" placeholder="請輸入姓名" {...f('name')} />
                  <FormInput label="電話 *" type="tel" placeholder="09XX-XXXXXX" {...f('phone')} />
                  <FormInput label="Email *" type="email" placeholder="your@email.com" {...f('email')} />
                  <FormInput label="取車地址 *" placeholder="台中市…" {...f('address')} />
                </div>
                <div className="mt-4">
                  <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>備註</label>
                  <textarea {...f('note')} rows={3} placeholder="特殊需求或備注…"
                    className="w-full rounded-lg px-4 py-2.5 text-sm text-white placeholder-neutral-600 outline-none resize-none"
                    style={{ background: 'var(--bg-base)', border: '1px solid var(--border-light)' }} />
                </div>
              </div>

              {/* Payment */}
              <div className="p-6 rounded-xl" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                <p className="text-white font-semibold mb-4 text-sm">付款方式</p>
                {[
                  { v: 'store', label: '到店付款', desc: '取車時現金或刷卡' },
                  { v: 'transfer', label: '銀行匯款', desc: '下單後 24 小時內完成匯款' },
                  { v: 'installment', label: '分期付款', desc: '請聯繫本行確認分期方案' },
                ].map(p => (
                  <label key={p.v}
                    className="flex items-start gap-3 p-3.5 rounded-lg mb-2 cursor-pointer transition-all duration-200"
                    style={{
                      border: `1px solid ${form.payment === p.v ? 'rgba(249,115,22,0.3)' : 'var(--border)'}`,
                      background: form.payment === p.v ? 'rgba(249,115,22,0.05)' : 'transparent',
                    }}>
                    <input type="radio" name="pay" value={p.v} checked={form.payment === p.v}
                      onChange={() => setForm(prev => ({ ...prev, payment: p.v }))} className="mt-0.5 accent-orange-500" />
                    <div>
                      <p className="text-white text-sm font-medium">{p.label}</p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{p.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="p-6 rounded-xl sticky top-20 h-fit" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
              <p className="text-white font-semibold mb-4 text-sm">訂單明細</p>
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {items.map(i => (
                  <div key={i.productId} className="flex gap-3">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0" style={{ background: 'var(--bg-overlay)' }}>
                      <Image src={i.image} alt={i.name} fill className="object-cover" sizes="48px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs line-clamp-2">{i.name}</p>
                      <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>×{i.quantity}</p>
                    </div>
                    <span className="text-xs font-medium whitespace-nowrap" style={{ color: 'var(--accent)' }}>
                      {formatPrice(i.price * i.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between py-4" style={{ borderTop: '1px solid var(--border)' }}>
                <span className="text-white text-sm font-medium">總計</span>
                <span className="font-black text-lg" style={{ color: 'var(--accent)' }}>{formatPrice(totalAmount)}</span>
              </div>
              <Button type="submit" size="lg" className="w-full" loading={busy}>
                {busy ? '處理中…' : '確認下單'}
              </Button>
              <p className="text-[11px] text-center mt-3" style={{ color: 'var(--text-ghost)' }}>
                下單後客服將於 1 個工作日內聯繫
              </p>
            </div>
          </div>
        </form>
      </PageContainer>
    </>
  )
}
