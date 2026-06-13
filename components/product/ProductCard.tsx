'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { Product } from '@/types'
import { formatPrice } from '@/lib/utils'
import { useCart } from '@/context/CartContext'
import { useAuth } from '@/context/AuthContext'

export default function ProductCard({ product }: { product: Product }) {
  const { addItem, isInCart } = useCart()
  const { isAuthenticated, addToWishlist, removeFromWishlist, isInWishlist } = useAuth()
  const inCart     = isInCart(product.id)
  const inWishlist = isInWishlist(product.id)
  const price      = product.salePrice ?? product.price
  const discount   = product.salePrice ? Math.round(((product.price - product.salePrice) / product.price) * 100) : 0

  const handleCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({ productId: product.id, name: product.name, price, image: product.images[0] ?? '/images/placeholder.svg', quantity: 1, category: product.category })
  }
  const handleWish = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!isAuthenticated) return
    if (inWishlist) removeFromWishlist(product.id)
    else addToWishlist(product.id)
  }

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-1"
      style={{
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border)',
        boxShadow: '0 1px 0 rgba(255,255,255,0.03) inset',
      }}
      onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(249,115,22,0.3)'}
      onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden" style={{ background: 'var(--bg-overlay)' }}>
        <Image
          src={product.images[0] ?? '/images/placeholder.svg'}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width:640px) 50vw,(max-width:1024px) 33vw,25vw"
        />

        {/* Top badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="text-white text-[10px] font-bold px-2 py-0.5 rounded-md"
              style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)' }}>
              -{discount}%
            </span>
          )}
          {product.stock === 0 && (
            <span className="text-[10px] px-2 py-0.5 rounded-md"
              style={{ background: 'rgba(0,0,0,0.7)', color: 'var(--text-muted)' }}>售完</span>
          )}
          {product.stock > 0 && product.stock <= 2 && (
            <span className="text-yellow-300 text-[10px] px-2 py-0.5 rounded-md"
              style={{ background: 'rgba(0,0,0,0.7)' }}>僅剩{product.stock}件</span>
          )}
        </div>

        {/* Wishlist */}
        {isAuthenticated && (
          <button
            onClick={handleWish}
            className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200"
            style={{
              background: inWishlist ? 'rgba(239,68,68,0.2)' : 'rgba(0,0,0,0.5)',
              color: inWishlist ? '#f87171' : 'rgba(255,255,255,0.4)',
              opacity: inWishlist ? 1 : undefined,
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill={inWishlist ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/>
            </svg>
          </button>
        )}

        {/* Overlay gradient */}
        <div className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
          style={{ background: 'linear-gradient(transparent, rgba(5,5,5,0.6))' }} />
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <div>
          <p className="text-[10px] font-semibold tracking-widest uppercase mb-1" style={{ color: 'var(--accent)' }}>
            {product.category}
          </p>
          <h3 className="text-white text-sm font-medium leading-snug line-clamp-2">{product.name}</h3>
        </div>

        <div className="flex items-end gap-2 mt-auto">
          {product.salePrice ? (
            <>
              <span className="font-bold text-sm" style={{ color: 'var(--accent)' }}>{formatPrice(product.salePrice)}</span>
              <span className="text-[11px] line-through" style={{ color: 'var(--text-ghost)' }}>{formatPrice(product.price)}</span>
            </>
          ) : (
            <span className="text-white font-bold text-sm">{formatPrice(product.price)}</span>
          )}
        </div>

        <button
          onClick={handleCart}
          disabled={product.stock === 0}
          className="w-full py-2 rounded-lg text-xs font-medium transition-all duration-200"
          style={{
            background: product.stock === 0
              ? 'rgba(255,255,255,0.04)'
              : inCart
                ? 'rgba(34,197,94,0.1)'
                : 'rgba(249,115,22,0.1)',
            color: product.stock === 0
              ? 'var(--text-ghost)'
              : inCart
                ? '#4ade80'
                : 'var(--accent)',
            border: `1px solid ${product.stock === 0 ? 'transparent' : inCart ? 'rgba(34,197,94,0.2)' : 'rgba(249,115,22,0.2)'}`,
            cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
          }}
        >
          {product.stock === 0 ? '已售完' : inCart ? '✓ 已加入' : '加入購物車'}
        </button>
      </div>
    </Link>
  )
}
