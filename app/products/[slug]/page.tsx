'use client'

import { use, useState } from 'react'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getProductBySlug, formatPrice } from '@/lib/utils'
import { useCart } from '@/context/CartContext'
import { useAuth } from '@/context/AuthContext'
import { Button, PageContainer } from '@/components/ui'

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const product  = getProductBySlug(slug)
  if (!product) notFound()

  const [imgIdx, setImgIdx] = useState(0)
  const [qty, setQty]       = useState(1)
  const [flash, setFlash]   = useState(false)
  const { addItem, isInCart } = useCart()
  const { isAuthenticated, addToWishlist, removeFromWishlist, isInWishlist } = useAuth()

  const inCart     = isInCart(product.id)
  const inWishlist = isInWishlist(product.id)
  const price      = product.salePrice ?? product.price
  const discount   = product.salePrice ? Math.round(((product.price - product.salePrice) / product.price) * 100) : 0

  const addToCart = () => {
    addItem({ productId: product.id, name: product.name, price, image: product.images[0] ?? '/images/placeholder.svg', quantity: qty, category: product.category })
    setFlash(true)
    setTimeout(() => setFlash(false), 1800)
  }

  return (
    <div className="pt-[60px] min-h-screen" style={{ background: 'var(--bg-base)' }}>
      {/* Breadcrumb */}
      <div className="py-3" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
          <Link href="/" className="hover:text-white transition-colors">首頁</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-white transition-colors">商品</Link>
          <span>/</span>
          <span className="text-white truncate">{product.name}</span>
        </div>
      </div>

      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Images */}
          <div>
            <div className="relative aspect-square rounded-xl overflow-hidden mb-3"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
              <Image src={product.images[imgIdx] ?? '/images/placeholder.svg'} alt={product.name}
                fill className="object-cover" sizes="(max-width:1024px) 100vw,50vw" priority />
              {discount > 0 && (
                <div className="absolute top-4 left-4 text-white text-xs font-bold px-2.5 py-1 rounded-lg"
                  style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)' }}>
                  -{discount}%
                </div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setImgIdx(i)}
                    className="relative w-20 h-20 rounded-lg overflow-hidden transition-all duration-200"
                    style={{ border: `2px solid ${imgIdx === i ? 'var(--accent)' : 'var(--border)'}` }}>
                    <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: 'var(--accent)' }}>{product.category}</p>
            <h1 className="text-white text-2xl sm:text-3xl font-bold tracking-tight mb-5">{product.name}</h1>

            {/* Price */}
            <div className="flex items-end gap-3 mb-5">
              <span className="text-3xl font-black" style={{ color: product.salePrice ? 'var(--accent)' : 'white' }}>
                {formatPrice(price)}
              </span>
              {product.salePrice && (
                <>
                  <span className="text-lg line-through" style={{ color: 'var(--text-ghost)' }}>{formatPrice(product.price)}</span>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-md"
                    style={{ background: 'rgba(249,115,22,0.1)', color: 'var(--accent)', border: '1px solid rgba(249,115,22,0.2)' }}>
                    省 {formatPrice(product.price - product.salePrice)}
                  </span>
                </>
              )}
            </div>

            {/* Stock indicator */}
            <div className="flex items-center gap-2 mb-6">
              <span className={`w-2 h-2 rounded-full ${product.stock === 0 ? 'bg-red-500' : product.stock <= 3 ? 'bg-yellow-500' : 'bg-green-500'}`} />
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {product.stock === 0 ? '缺貨中' : product.stock <= 3 ? `庫存僅剩 ${product.stock} 件` : '現貨充足'}
              </span>
            </div>

            {/* Qty + add */}
            {product.stock > 0 && (
              <div className="flex gap-3 mb-3">
                <div className="flex items-center rounded-lg overflow-hidden"
                  style={{ border: '1px solid var(--border-light)' }}>
                  <button onClick={() => setQty(q => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center text-sm transition-colors hover:bg-white/5"
                    style={{ color: 'var(--text-muted)' }}>−</button>
                  <span className="w-12 text-center text-sm text-white font-medium"
                    style={{ borderLeft: '1px solid var(--border-light)', borderRight: '1px solid var(--border-light)' }}>
                    {qty}
                  </span>
                  <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                    className="w-10 h-10 flex items-center justify-center text-sm transition-colors hover:bg-white/5"
                    style={{ color: 'var(--text-muted)' }}>＋</button>
                </div>
                <Button onClick={addToCart} size="lg" className="flex-1">
                  {flash ? '✓ 已加入購物車' : inCart ? '再次加入' : '加入購物車'}
                </Button>
              </div>
            )}

            {isAuthenticated && (
              <button
                onClick={() => inWishlist ? removeFromWishlist(product.id) : addToWishlist(product.id)}
                className="w-full py-2.5 rounded-lg text-xs font-medium mb-6 transition-all duration-200"
                style={{
                  border: '1px solid var(--border-light)',
                  color: inWishlist ? '#f87171' : 'var(--text-muted)',
                  background: inWishlist ? 'rgba(239,68,68,0.05)' : 'transparent',
                }}>
                {inWishlist ? '♥ 已收藏' : '♡ 加入收藏'}
              </button>
            )}

            {/* Description */}
            <div className="pt-5" style={{ borderTop: '1px solid var(--border)' }}>
              <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--text-muted)' }}>商品說明</p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{product.description}</p>
            </div>

            {/* Specs */}
            {Object.keys(product.specifications).length > 0 && (
              <div className="mt-6 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
                <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: 'var(--text-muted)' }}>規格表</p>
                <table className="w-full text-xs">
                  <tbody>
                    {Object.entries(product.specifications).map(([k, v]) => (
                      <tr key={k} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td className="py-2.5 pr-4 w-1/3" style={{ color: 'var(--text-muted)' }}>{k}</td>
                        <td className="py-2.5" style={{ color: 'var(--text-secondary)' }}>{String(v)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </PageContainer>
    </div>
  )
}
